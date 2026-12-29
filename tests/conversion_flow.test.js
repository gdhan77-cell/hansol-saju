'use strict';
/* 신청·입금 전환 흐름 (2026-12-29) — 외부 패키지 없이 HTML 원문과 순수 함수만 검사한다 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.join(__dirname, '..');
const v1 = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const v2 = fs.readFileSync(path.join(root, 'v2/index.html'), 'utf8');
const PAGES = [['1호기', v1], ['2호기', v2]];

/* 함수 본문을 중괄호 짝으로 꺼낸다 */
function fnOf(html, name) {
  const s = html.indexOf('function ' + name + '(');
  assert.ok(s > -1, name + ' 함수가 있어야 합니다');
  let depth = 0;
  for (let i = html.indexOf('{', s); i < html.length; i++) {
    if (html[i] === '{') depth++;
    else if (html[i] === '}' && --depth === 0) return html.slice(s, i + 1);
  }
  throw new Error(name + ' 함수가 닫히지 않았습니다');
}
function scriptsOf(html) {
  return [...html.matchAll(/<script(?![^>]*\b(?:src|type)=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
}
/* 화면에 보이는 본문만: 스크립트·스타일·주석·태그를 뺀다 */
function textOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, '');
}
/* v2 완료 화면(S7) 원문 */
const s7 = v2.slice(v2.indexOf('id="s7"'), v2.indexOf('</main>'));
const s6 = v2.slice(v2.indexOf('id="s6"'), v2.indexOf('id="s7"'));
const done1 = v1.slice(v1.indexOf('id="screenDone">'), v1.indexOf('<section id="faq">'));

test('[전환 1] 베타 마감·금액 상수, 옛 날짜 문구 없음', () => {
  for (const [name, html] of PAGES) {
    assert.ok(html.includes("new Date('2027-02-28T23:59:59+09:00')"), name);
    assert.match(html, /\b24500\b/, name);
    assert.match(html, /\b49000\b/, name);
    assert.doesNotMatch(html, /2월 4일|12월 31일/, name);
  }
});

test('[전환 2] 상품가 네 가지가 모두 있고 금지된 저가 상품이 없다', () => {
  const low = new RegExp('(?<![0-9,])9' + ',?900(?![0-9])');
  const phrase = new RegExp('입문' + '\\s*상품');
  for (const [name, html] of PAGES) {
    for (const won of ['19,900', '24,500', '49,000', '150,000']) assert.ok(html.includes(won), name + ' ' + won);
    assert.doesNotMatch(html, low, name);
    assert.doesNotMatch(html, phrase, name);
  }
});

test('[전환 3] 1호기 모바일 고정 CTA: hidden 시작 · 760px 이하 규칙 · 클릭 기록', () => {
  const tag = v1.match(/<div[^>]*id="stickyCta"[^>]*>/);
  assert.ok(tag, 'stickyCta 요소');
  assert.match(tag[0], /\shidden(?=[\s>])/);
  assert.match(v1, /id="stickyCtaLink" href="#apply"/);
  assert.match(v1, /@media\(max-width:760px\)\{\s*\.sticky-cta\{[^}]*position:fixed[^}]*z-index:35[^}]*safe-area-inset-bottom/);
  assert.ok(v1.includes("track('sticky_cta_click'"));
  assert.match(fnOf(v1, 'setPlan'), /stickyPrice/, '상품을 바꾸면 금액도 바뀐다');
});

test('[전환 4] 완료 화면 복사: 한 번에 복사 버튼 · 계좌는 숫자만', () => {
  assert.match(done1, /data-copy="all"/);
  assert.match(s7, /data-copy="all"/);
  for (const [name, html] of PAGES) {
    assert.ok(html.includes("track('copy_account'"), name);
    const digits = new Function('BANK', fnOf(html, 'accountDigits') + '; return accountDigits();');
    assert.strictEqual(digits({ account: '3333-06-1674908' }), '3333061674908', name);
    assert.match(html, /replace\(\/\[\^0-9\]\/g/, name);
    assert.match(html, /account:'3333-06-1674908'/, name + ' BANK 상수는 그대로');
  }
});

test('[전환 5] 문자 알림 링크: 안드로이드 ?body= · iOS &body=', () => {
  for (const [name, html] of PAGES) {
    const make = new Function('navigator', fnOf(html, 'smsHref') + "; return smsHref('가 나');");
    const enc = encodeURIComponent('가 나');
    assert.strictEqual(make({ userAgent: 'Linux; Android 15', maxTouchPoints: 5 }), 'sms:01087109935?body=' + enc, name);
    for (const ua of ['iPhone', 'iPad', 'iPod']) {
      assert.strictEqual(make({ userAgent: ua, maxTouchPoints: 5 }), 'sms:01087109935&body=' + enc, name + ' ' + ua);
    }
    assert.strictEqual(make({ userAgent: 'Macintosh', maxTouchPoints: 5 }), 'sms:01087109935&body=' + enc, name + ' iPadOS');
    assert.ok(html.includes("track('sms_click'"), name);
  }
});

test('[전환 6] 신청·견본·오류 기록 이벤트와 2호기 견본 열림 신호', () => {
  for (const ev of ['apply_cta_click', 'sample_apply_click', 'sample_pdf_click', 'form_error']) {
    assert.ok(v1.includes("track('" + ev + "'"), ev);
  }
  for (const from of ['hero', 'promo']) assert.ok(v1.includes('data-cta="' + from + '"'), from);
  assert.ok(v2.includes("new CustomEvent('hs2:sample-open')"));
  assert.ok(v2.includes("addEventListener('hs2:sample-open'"));
  assert.ok(v2.includes("track('sample_view'"));
  assert.ok(v2.includes("track('sample_pdf_click'"));
  assert.ok(v2.includes(':not([data-sample-open])'), '모달을 여는 링크를 PDF 클릭으로 세지 않는다');
});

test('[전환 6-1] 새 이벤트 meta 에 개인정보 칸이 없고 이름 규칙이 맞다', () => {
  for (const [name, html] of PAGES) {
    for (const m of html.matchAll(/track\('([^']+)'([^\n]*)/g)) {
      assert.match(m[1], /^[a-z0-9_]{2,32}$/, name);
      assert.doesNotMatch(m[2], /val\(|\bemail\b|\bphone\b|\bbirth\b|depositor|S\.name|data\.name/, name + ' ' + m[1]);
    }
  }
});

test('[전환 7] 2호기 입금 기한 문구와 영업일 2일 계산(토·일 제외, KST 기준)', () => {
  const due = '신청일부터 3일 이내에 입금하지 않으면 착수하지 않고 신청이 자동으로 취소·종료됩니다.';
  assert.ok(s7.includes(due));
  assert.ok(s6.includes(due));
  assert.match(s7, /3일 이내\(빠를수록 좋습니다\)에 입금해 주세요/);
  const add = new Function(fnOf(v2, 'addBizDays2') + '; return addBizDays2;')();
  const on = (iso) => add(Date.parse(iso), 2).toISOString().slice(0, 10);
  assert.strictEqual(on('2027-01-04T10:00:00+09:00'), '2027-01-06', '월 → 수');
  assert.strictEqual(on('2027-01-07T10:00:00+09:00'), '2027-01-11', '목 → 월');
  assert.strictEqual(on('2027-01-08T10:00:00+09:00'), '2027-01-12', '금 → 화');
  assert.strictEqual(on('2027-01-09T10:00:00+09:00'), '2027-01-12', '토 → 화');
  assert.strictEqual(on('2027-01-08T00:30:00+09:00'), '2027-01-12', 'KST 자정 직후도 금요일로 센다');
  assert.match(fnOf(v2, 'showDone'), /addBizDays2\(Date\.now\(\), 2\)/);
});

test('[전환 8] 집 주소·비밀 키 문자열이 없다', () => {
  /* 공개 저장소에 주소를 다시 적지 않도록, 금지 단어는 SHA-256 으로만 대조한다 */
  const HASHES = JSON.parse(fs.readFileSync(path.join(__dirname, 'banned_words.sha256.json'), 'utf8'));
  for (const [name, html] of PAGES) {
    for (const { len, sha256 } of HASHES) {
      const seen = new Set();
      for (let i = 0; i + len <= html.length; i++) seen.add(html.slice(i, i + len));
      for (const w of seen) {
        assert.notStrictEqual(crypto.createHash('sha256').update(w).digest('hex'), sha256, name + '에 금지된 주소 문자열이 있습니다');
      }
    }
    for (const k of ['AKIA', 'AIza', 'sk-' + 'ant', 'sk-' + 'proj']) assert.ok(!html.includes(k), name + ' ' + k);
  }
});

test('[전환 9] 용어는 챕터 — 번호 붙은 ‘장’ 표기가 본문에 없다', () => {
  for (const [name, html] of PAGES) {
    const body = textOf(html);
    assert.match(body, /11챕터/, name);
    assert.match(body, /10챕터/, name);
    assert.doesNotMatch(body, /제\s*\d+\s*장|(?<!\d)1[01]\s*장/, name);
  }
});

test('[전환 10] 문서가 닫히고, 스크립트 문법이 맞으며, ES5 문법만 쓴다', () => {
  for (const [name, html] of PAGES) {
    assert.match(html, /<\/html>\s*$/i, name);
    assert.doesNotMatch(html, /<script[^>]+src="https?:/i, name + ' 외부 스크립트');
    for (const src of scriptsOf(html)) {
      new Function(src);
      const code = src.replace(/\/\*[\s\S]*?\*\//g, '');
      assert.doesNotMatch(code, /=>|\?\.[A-Za-z_$[(]|`|(?:^|[;{\s])(?:let|const)\s+[A-Za-z_$]/, name + ' ES5');
    }
  }
});

test('[전환 11] 견본 창: 쪽별 설명 · 신청 버튼 · 가격 링크가 창을 닫는다', () => {
  for (const cap of ['질문과 세 문장의 답', '앞으로 열두 달 — 달력 표', '열두 달 — 달마다의 흐름', '일주별 낭송시와 낭송법']) {
    for (const [name, html] of PAGES) assert.match(html, new RegExp('<figcaption>[^<]*' + cap), name + ' ' + cap);
  }
  assert.match(v1, /id="sampleApply"/);
  assert.match(v1, /href="#product" data-sample-close>/);
  assert.doesNotMatch(v1, /앞 다섯 쪽만 담았습니다/);
});

test('[전환 12] 1호기 동의 안내: 전문 5줄은 접고 필수 체크는 밖에 둔다', () => {
  const box = v1.slice(v1.indexOf('id="step1Consent"'), v1.indexOf('id="e_privacy"'));
  const fold = box.match(/<details class="consent-fold">[\s\S]*?<\/details>/)[0];
  assert.strictEqual((fold.match(/<li>/g) || []).length, 5);
  assert.ok(!fold.includes('c_privacy'));
  assert.match(box, /id="c_privacy"/);
});

test('[전환 13] 1호기 베타 종료 상태: 베타 문구는 beta-only, 출시 기념가 문구는 beta-after 로 갈린다', () => {
  assert.match(v1, /상품·가격 · <span class="beta-only">베타 모집\(30명 한정\)<\/span><span class="beta-after">출시 기념가<\/span>/);
  assert.match(v1, /<span class="beta-only">프리미엄 베타 특가 24,500원은 [^<]*<\/span><span class="beta-after">프리미엄 리포트는 출시 기념가 49,000원\(정가 59,000원\)이며 종료일은 미정입니다\. <\/span>기본 리포트 19,900원/);
  assert.match(v1, /<details class="faq beta-only" open>\s*<summary>베타 특가는 무엇인가요\?/);
  const faq = v1.match(/<details class="faq beta-after" open>\s*<summary>출시 기념가는 무엇인가요\?[\s\S]*?<\/details>/);
  assert.ok(faq, '베타 종료 뒤 FAQ');
  assert.doesNotMatch(faq[0].replace(/<[^>]+>/g, ''), /베타|24,500/);
  assert.match(v1, /\.beta-over \.beta-only\{display:none!important\}/);
  assert.match(v1, /\.beta-over details\.beta-after\{display:block\}/);
  assert.match(fnOf(v1, 'collectSrc'), /if\(!BETA_ON\) from = from\.replace\('베타 ', ''\)/);
});

test('[전환 14] 2호기 next5 → stepEvent(6) → go(6): 가격 화면 진입 때 price_view 를 남긴다', () => {
  const h = v2.match(/\$\('#next5'\)\.addEventListener\('click', function\(\)\{([\s\S]*?)\n    \}\);/);
  assert.ok(h, 'next5 핸들러');
  assert.match(h[1], /if\(!validate5\(\)\) return;\s*sendLead\(\);\s*stepEvent\(6\);\s*go\(6\);/);
  assert.match(fnOf(v2, 'stepEvent'), /if\(n === 6\) track\('price_view'\)/);
});
