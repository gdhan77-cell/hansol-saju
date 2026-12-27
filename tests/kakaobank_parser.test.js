'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const src = fs.readFileSync(path.join(__dirname, '../patches/kakaobank_parser_fix.gs'), 'utf8');
const box = {
  str_: (v) => (v === null || v === undefined ? '' : String(v)),
  num_: (v) => { const n = Number(v); return Number.isNaN(n) ? 0 : n; },
};
vm.createContext(box);
vm.runInContext(src, box);
const parse = box.parseDeposit_;
const pick = (d) => d && { direction: d.direction, amount: d.amount, depositor: d.depositor };

const LIVE_OUT = '보낸사람 : 15993333 20261217 오후 11 [Web발신] [카카오뱅크] 한*동(4908) 12/17 23:12 출금 10,000원 한솔테스트입금 반환 잔액 24,500원';
const MULTI_IN = '보낸사람 : 15993333\n[Web발신]\n[카카오뱅크]\n한*동(4908)\n11/03 03:44\n입금 30,000원\n김흥천\n잔액 40,000원';
const ONE = (body) => '[Web발신] [카카오뱅크] 한*동(4908) 12/17 23:12 ' + body;
const IN_30000 = { direction: 'in', amount: 30000, depositor: '김흥천' };

test('라이브 출금 문자(1a28458e5b99e05c)는 out · 10000', () => {
  assert.deepStrictEqual(pick(parse(LIVE_OUT)), { direction: 'out', amount: 10000, depositor: '' });
  assert.strictEqual(parse(LIVE_OUT).time, '23:12');
});

test('여러 줄 출금 문자도 메모의 입금에 속지 않는다', () => {
  const t = MULTI_IN.replace('입금 30,000원', '출금 10,000원').replace('김흥천', '한솔테스트입금');
  assert.deepStrictEqual(pick(parse(t)), { direction: 'out', amount: 10000, depositor: '' });
});

test('여러 줄 입금 문자', () => {
  const d = parse(MULTI_IN);
  assert.deepStrictEqual(pick(d), IN_30000);
  assert.strictEqual(d.time, '03:44');
  assert.strictEqual(d.raw, MULTI_IN.replace(/\n/g, ' / '));
});

test('CRLF 줄바꿈도 같다', () => {
  assert.deepStrictEqual(pick(parse(MULTI_IN.replace(/\n/g, '\r\n'))), IN_30000);
});

test('한 줄 입금 문자', () => {
  assert.deepStrictEqual(pick(parse(ONE('입금 30,000원 김흥천 잔액 54,500원'))), IN_30000);
  assert.deepStrictEqual(pick(parse('보낸사람 : 15993333 20261217 오후 11 ' + ONE('입금 30,000원 김흥천 잔액 54,500원'))), IN_30000);
});

test('입금 문자의 메모에 출금·반환이 있어도 in', () => {
  for (const memo of ['환불반환 김흥천', '출금반환 김흥천', '김흥천 출금', '김흥천 반환']) {
    assert.deepStrictEqual(pick(parse(ONE('입금 30,000원 ' + memo + ' 잔액 54,500원'))), IN_30000, memo);
  }
  assert.deepStrictEqual(pick(parse(MULTI_IN.replace('김흥천', '출금반환\n김흥천'))), IN_30000);
});

test('v4.9.7 testParseDeposit() 의 기존 입금 형식 유지', () => {
  const cases = [
    ['[카카오뱅크] 입금 안내\n입금자: 서정우\n입금금액 30,000원\n잔액 100,000원', '서정우'],
    ['카카오뱅크 입금 30,000원 서정우', '서정우'],
    ['[Web발신]\n[카카오뱅크]\n11/17 09:41\n출금 50,000원\n잔액 10,000원\n입금 30,000원\n김은정', '김은정'],
  ];
  for (const [text, depositor] of cases) {
    assert.deepStrictEqual(pick(parse(text)), { direction: 'in', amount: 30000, depositor });
  }
});

test('잔액은 거래 금액으로 읽지 않는다', () => {
  assert.strictEqual(parse(ONE('잔액 24,500원')), null);
  assert.strictEqual(parse('입금\n잔액 24,500원'), null);
  assert.strictEqual(parse(ONE('잔액 24,500원 출금 10,000원 한솔입금')).amount, 10000);
});

test('이름이 없는 한 줄 입금은 입금자명을 지어내지 않는다', () => {
  const d = parse('보낸사람 : 15993333 20261217 오후 11 ' + ONE('입금 30,000원 잔액 54,500원'));
  assert.deepStrictEqual(pick(d), { direction: 'in', amount: 30000, depositor: '' });
});

test('금액 없는 문자·빈 값은 null', () => {
  for (const t of ['', '   \n ', null, undefined, '[카카오뱅크] 입금 안내', '[카카오뱅크] 출금 안내']) {
    assert.strictEqual(parse(t), null);
  }
});

test('smsFlow_ 분류', () => {
  assert.strictEqual(box.smsFlow_(LIVE_OUT), 'out');
  assert.strictEqual(box.smsFlow_(MULTI_IN), 'in');
  assert.strictEqual(box.smsFlow_('출금\n10,000원\n한솔테스트입금\n잔액 24,500원'), 'out');
  assert.strictEqual(box.smsFlow_('[카카오뱅크] 출금 안내'), 'out');
  assert.strictEqual(box.smsFlow_(''), '');
});

test("checkBankDepositEmails() 안내 코드: '출금 알림 제외' 로 분류된다", () => {
  /* 패치 주석의 [후] 코드를 그대로 꺼내 실행한다 */
  const after = src.split('[후]')[1].split('checked++;')[0];
  const route = (body) => {
    const marks = [];
    const run = vm.runInContext('(function(body, id, mark){ do {' + after + ' return "대조 진행"; } while(false); })', box);
    const passed = run(body, 'id1', (id, result, dep) => marks.push([result, dep ? dep.amount : '']));
    return passed || marks[0];
  };
  assert.deepStrictEqual(route(LIVE_OUT), ['출금 알림 제외', 10000]);
  assert.deepStrictEqual(route('[카카오뱅크] 출금 안내'), ['출금 알림 제외', '']);
  assert.deepStrictEqual(route('[카카오뱅크] 입금 안내'), ['금액을 읽지 못함', '']);
  assert.strictEqual(route(MULTI_IN), '대조 진행');
});
