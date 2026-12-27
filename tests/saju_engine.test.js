'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const box = {};
vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets/saju-engine.js'), 'utf8'), box);
const E = box.SajuEngine;
const OPT = { useSolarTime: true, dst: 'auto', jasi: 'yaja', shinsalBase: 'year' };   /* 1호기 tpSubmit 과 같은 옵션 */
const calc = (o) => E.calculate(Object.assign({ calendar: 'solar', leap: false, hour: 12, minute: 0, timeUnknown: false,
  gender: 'M', longitude: 126.978, timeZone: 'Asia/Seoul', placeName: '서울' }, o), OPT);
const gz = (r) => ['year', 'month', 'day', 'hour'].map((k) => (r.chart[k] ? r.chart[k].hanja : ''));

test('엔진이 전역 SajuEngine 으로 올라온다', () => assert.strictEqual(typeof E.calculate, 'function'));

test('양력 1950-07-31 22:45 남성', () => {
  const r = calc({ year: 1950, month: 7, day: 31, hour: 22, minute: 45 });
  assert.deepStrictEqual(gz(r), ['庚寅', '癸未', '丁卯', '辛亥']);
  assert.strictEqual(r.dayMaster.stem, r.chart.day.hanja[0]);
  assert.strictEqual(r.input.gender, '남');
  assert.strictEqual(Object.values(r.elements).reduce((a, b) => a + b, 0), 8);
});

test('양력 1990-03-15 10:30 여성', () => {
  const r = calc({ year: 1990, month: 3, day: 15, hour: 10, minute: 30, gender: 'F' });
  assert.deepStrictEqual(gz(r), ['庚午', '己卯', '己卯', '己巳']);
  assert.strictEqual(r.dayMaster.stem, r.chart.day.hanja[0]);
  assert.strictEqual(r.input.gender, '여');
});

test('출생시각을 모르면 시주만 비고 나머지는 채워진다', () => {
  const r = calc({ year: 1990, month: 3, day: 15, gender: 'F', timeUnknown: true });
  assert.ok(!r.chart.hour);
  assert.deepStrictEqual(gz(r), [...['庚午', '己卯', '己卯', '己巳'].slice(0, 3), '']);
  assert.strictEqual(Object.values(r.elements).reduce((a, b) => a + b, 0), 6);
  assert.match(r.warnings.join(' '), /시주를 비우고/);
});

test('음력 입력은 같은 날 양력 입력과 결과가 같다', () => {
  /* 음력 1990년 2월 19일 = 양력 1990년 3월 15일 */
  const lunar = calc({ calendar: 'lunar', year: 1990, month: 2, day: 19, hour: 10, minute: 30, gender: 'F' });
  assert.deepStrictEqual({ ...lunar.input.solar }, { year: 1990, month: 3, day: 15 });
  assert.deepStrictEqual(gz(lunar), ['庚午', '己卯', '己卯', '己巳']);
});

test('없는 날짜는 오류로 알린다', () => {
  assert.throws(() => calc({ year: 1990, month: 2, day: 30 }), /존재하지 않는 날짜/);
});
