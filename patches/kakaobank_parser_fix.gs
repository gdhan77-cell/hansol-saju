/*
 * 카카오뱅크 입·출금 문자 파서 패치
 * ─────────────────────────────────────────────────────────────
 * 대상: 한솔 명리 Apps Script Code.gs v4.9.7 (2026-12-15, API_VERSION 17)
 * 계기: 라이브 메일 1a28458e5b99e05c — 출금 문자인데 메모 '한솔테스트입금' 의 '입금' 때문에
 *       출금 제외 조건을 지나갔고, 한 줄 문자 전체가 '잔액·출금' 줄로 걸려 '금액을 읽지 못함' 으로 남음.
 *
 * 적용 방법 (이 파일을 새 .gs 파일로 추가하지 마십시오. 같은 이름의 함수가 두 벌이 됩니다)
 *   1) Code.gs 를 백업합니다.
 *   2) Code.gs 의 기존 parseDeposit_() 함수 전체를 아래 [1]·[2] 코드로 바꿉니다.
 *   3) checkBankDepositEmails() 안의 네 줄을 맨 아래 [3] 의 '후' 코드로 바꿉니다.
 *   4) 편집기에서 testParseDeposit() 을 실행해 '4 / 4 통과' 를 확인한 뒤 저장·배포합니다.
 *
 * 순수 함수입니다. Apps Script 서비스는 부르지 않고 Code.gs 의 str_()·num_() 만 씁니다.
 */

/* ───────────── [1] 새 헬퍼 ───────────── */

/* 한 줄에서 '입금 N원'·'출금 N원' 거래 표시를 찾습니다. '원' 이 붙은 것을 먼저 믿고, 여럿이면 앞의 것을 씁니다.
   메모의 '한솔테스트입금' 처럼 금액이 바로 붙지 않은 낱말은 거래로 보지 않습니다. */
function smsTx_(line) {
  var s = str_(line);
  var m = s.match(/(입금|출금)\s*(?:금액)?\s*[:：]?\s*([0-9][0-9,]{2,})\s*원/) ||
          s.match(/(입금|출금)\s*(?:금액)?\s*[:：]?\s*([0-9][0-9,]{2,})/);
  if (!m) return null;
  return { direction: m[1] === '입금' ? 'in' : 'out', amount: num_(m[2].replace(/,/g, '')), index: m.index };
}

/* 문자를 줄로 나눕니다. 거래와 잔액이 한 줄에 붙어 온 문자만 '잔액 N원' 을 따로 떼어 냅니다. */
function smsLines_(text) {
  var out = [];
  str_(text).replace(/\r/g, '').split('\n').forEach(function (l) {
    if (smsTx_(l)) l = l.replace(/((?:잔액|잔고|누적|한도)\s*[:：]?\s*-?[0-9][0-9,]*\s*원?)/g, '\n$1\n');
    l.split('\n').forEach(function (x) {
      x = x.replace(/\s+/g, ' ').trim();
      if (x) out.push(x);
    });
  });
  return out;
}

/* 문자 전체에서 실제 거래 한 건을 고릅니다.
   출금 뒤 다른 줄이 '입금 N원' 으로 시작하면(두 거래가 함께 온 문자) 기존처럼 입금을 고릅니다. */
function smsPickTx_(lines) {
  var first = null;
  for (var i = 0; i < lines.length; i++) {
    var tx = smsTx_(lines[i]);
    if (!tx) continue;
    if (!first) { first = { direction: tx.direction, amount: tx.amount, line: i }; if (tx.direction === 'in') return first; }
    else if (tx.direction === 'in' && tx.index === 0) return { direction: 'in', amount: tx.amount, line: i };
  }
  return first;
}

/* 거래 방향: 'in'(입금) | 'out'(출금) | ''(알 수 없음) */
function smsFlow_(text) {
  var lines = smsLines_(text);
  var tx = smsPickTx_(lines) || smsTx_(lines.join(' '));   /* '출금' 과 금액이 다른 줄에 온 경우까지 */
  if (tx) return tx.direction;
  var s = lines.join(' ');
  var hasIn = s.indexOf('입금') > -1, hasOut = s.indexOf('출금') > -1;
  if (hasOut && !hasIn) return 'out';
  if (hasIn && !hasOut) return 'in';
  return '';
}

/* ───────────── [2] parseDeposit_ 교체판 ───────────── */

/*
 * 입·출금 문자 한 건을 읽어 { raw, amount, depositor, time, direction } 을 돌려줍니다.
 * - 출금 문자도 금액을 읽어 direction:'out' 으로 돌려줍니다(입금자명은 빈칸).
 * - 금액을 읽지 못하면 null 입니다.
 * - 입금 문자의 금액·입금자명을 찾는 순서는 v4.9.7 과 같습니다.
 */
function parseDeposit_(text) {
  var raw = str_(text).replace(/\r/g, '');
  var lines = smsLines_(raw);
  if (!lines.length) return null;

  var direction = smsFlow_(raw);
  var tx = smsPickTx_(lines);
  var isBalance = function (l) { return /잔액|잔고|누적|한도|출금|송금|이체완료|입금완료\s*취소/.test(l); };
  var nameOk = function (t) {
    if (!/^[가-힣]{2,6}$/.test(t)) return false;
    if (/^(입금|출금|잔액|잔고|이체|송금|카카오뱅크|뱅크|은행|계좌|알림|안내|자동|이용|거래|보낸사람|오전|오후)$/.test(t)) return false;
    if (/(은행|뱅크|카드|계좌)$/.test(t)) return false;
    if (/(출금|반환|환불)$/.test(t)) return false;   /* '환불반환' 같은 메모는 이름이 아님 */
    return true;
  };
  var stripOuter = function (t) { return t.replace(/^[\[\](){}<>·.,:;\-]+|[\[\](){}<>·.,:;\-]+$/g, '').trim(); };

  /* 1) 금액 — '입금 N원'·'출금 N원' 을 가장 믿는다. 없으면 '원' 이 붙은 숫자(잔액 줄 제외). */
  var amount = tx ? tx.amount : 0, amountLine = tx ? tx.line : -1;
  if (!amount) {
    for (var j = 0; j < lines.length; j++) {
      if (direction === 'out' ? /잔액|잔고|누적|한도/.test(lines[j]) : isBalance(lines[j])) continue;
      var mAmt = lines[j].match(/([0-9][0-9,]{2,})\s*원/);
      if (mAmt) { amount = num_(mAmt[1].replace(/,/g, '')); amountLine = j; break; }
    }
  }
  if (!amount) return null;

  /* 2) 입금자명 — 출금 문자에서는 찾지 않는다 */
  var name = '';
  if (direction !== 'out') {
    var lab = raw.match(/(?:입금자|보낸분|보내는분|보낸사람|의뢰인|성명|예금주)\s*[:：]?\s*([가-힣]{2,6})/);
    if (lab && nameOk(lab[1])) name = lab[1];
    if (!name) { var mNim = raw.match(/([가-힣]{2,6})\s*님/); if (mNim && nameOk(mNim[1])) name = mNim[1]; }
    if (!name) {
      for (var k = amountLine + 1; k < Math.min(lines.length, amountLine + 4); k++) {
        if (isBalance(lines[k])) continue;
        var t1 = stripOuter(lines[k]);
        if (nameOk(t1)) { name = t1; break; }
      }
    }
    if (!name) {
      for (var q = amountLine - 1; q >= Math.max(0, amountLine - 3); q--) {
        if (isBalance(lines[q])) continue;
        var t2 = stripOuter(lines[q]);
        if (/[0-9*()]/.test(t2)) continue;
        if (nameOk(t2)) { name = t2; break; }
      }
    }
    if (!name) {
      /* 같은 줄: 거래 금액 뒤 → 금액 앞 순서로 이름 후보를 찾는다(한 줄 형식) */
      var line = lines[amountLine];
      var from = tx ? smsTx_(line).index : 0;   /* 앞쪽 발신번호·날짜 숫자를 금액으로 보지 않게 */
      var am = line.slice(from).match(/[0-9][0-9,]{2,}\s*원?/);
      var cut = from + am.index;
      var tail = line.slice(cut + am[0].length).replace(/[\[\](){}]/g, ' ').split(/\s+/);
      for (var ti = 0; ti < tail.length && !name; ti++) { var tn = stripOuter(tail[ti]); if (nameOk(tn)) name = tn; }
      var head = line.slice(0, cut).replace(/[\[\](){}]/g, ' ').split(/\s+/);
      for (var hi = 0; hi < head.length && !name; hi++) { var hn = stripOuter(head[hi]); if (nameOk(hn)) name = hn; }
    }
    if (!name) {
      for (var r = 0; r < lines.length; r++) {
        if (isBalance(lines[r])) continue;
        var t3 = stripOuter(lines[r]);
        if (/[0-9*()]/.test(t3)) continue;
        if (nameOk(t3)) { name = t3; }
      }
    }
  }

  /* 3) 시각 */
  var tm = raw.match(/(\d{1,2}:\d{2})/);
  return { raw: raw.replace(/\n/g, ' / ').slice(0, 300), amount: amount, depositor: name, time: tm ? tm[1] : '', direction: direction };
}

/* ───────────── [3] checkBankDepositEmails() 에서 바꿀 부분 ─────────────

[전] v4.9.7
        if (body.indexOf('출금') > -1 && body.indexOf('입금') < 0) { mark(id, '출금 알림 제외'); continue; }
        var dep = parseDeposit_(body);
        if (!dep) { mark(id, '금액을 읽지 못함'); continue; }
        checked++;

[후]
        var dep = parseDeposit_(body);
        if (dep ? dep.direction === 'out' : smsFlow_(body) === 'out') { mark(id, '출금 알림 제외', dep); continue; }
        if (!dep) { mark(id, '금액을 읽지 못함'); continue; }
        checked++;

  · dep 가 null 이어도(출금인데 금액을 못 읽은 문자) 예전처럼 '출금 알림 제외' 로 남깁니다.
  · 이미 「입금메일_기록」 에 남은 1a28458e5b99e05c 행은 다시 처리되지 않습니다. 기록은 그대로 두어도 됩니다.
*/
