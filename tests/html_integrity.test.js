'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const v1 = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const v2 = fs.readFileSync(path.join(root, 'v2/index.html'), 'utf8');
const OG = 'https://gdhan77-cell.github.io/hansol-saju/assets/og-v2.png';

/* '(5영업일 이내)' 가운데 같은 줄 바로 앞(태그 제외 60자)에 환불·돌려 드림이 있는 것만 센다 */
function refundMentions(html) {
  let n = 0;
  for (const line of html.split('\n')) {
    const text = line.replace(/<[^>]+>/g, '');
    for (const m of text.matchAll(/\(5영업일 이내\)/g)) {
      if (/환불|돌려 드/.test(text.slice(Math.max(0, m.index - 60), m.index))) n++;
    }
  }
  return n;
}
function metaOf(html, key) {
  const m = html.match(new RegExp('<meta (?:property|name)="' + key + '" content="([^"]*)"'));
  return m && m[1];
}
/* 함수 본문을 중괄호 짝으로 꺼낸다 */
function bodyOf(html, name) {
  const s = html.indexOf('function ' + name + '(');
  assert.ok(s > -1, name + ' 함수가 있어야 합니다');
  let depth = 0;
  for (let i = html.indexOf('{', s); i < html.length; i++) {
    if (html[i] === '{') depth++;
    else if (html[i] === '}' && --depth === 0) return html.slice(s, i + 1);
  }
  throw new Error(name + ' 함수가 닫히지 않았습니다');
}

test('(1) 환불 문맥의 (5영업일 이내): 1호기 3곳 이상, 2호기 4곳 이상', () => {
  assert.ok(refundMentions(v1) >= 3, '1호기 ' + refundMentions(v1) + '곳');
  assert.ok(refundMentions(v2) >= 4, '2호기 ' + refundMentions(v2) + '곳');
});

test('(2) 2호기 OG·트위터 이미지는 og-v2.png', () => {
  assert.strictEqual(metaOf(v2, 'og:image'), OG);
  assert.strictEqual(metaOf(v2, 'twitter:image'), OG);
  assert.strictEqual(metaOf(v2, 'og:image:width'), '1200');
  assert.strictEqual(metaOf(v2, 'og:image:height'), '600');
  assert.match(metaOf(v2, 'og:image:alt'), /무료 미리보기/);
});

test('(3) og-v2.png 는 1200×600 PNG', () => {
  const b = fs.readFileSync(path.join(root, 'assets/og-v2.png'));
  assert.strictEqual(b.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.strictEqual(b.toString('latin1', 12, 16), 'IHDR');
  assert.deepStrictEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [1200, 600]);
});

test('(4) 1호기 img 전역 규칙에 height:auto', () => {
  assert.match(v1, /(?:^|[\n},])\s*img\s*\{[^}]*height\s*:\s*auto/);
});

test('(5) 추가 금지된 저가 상품 금액·문구가 없다', () => {
  /* 기존 상품가 19,900원 안의 글자는 제외하고, 단독 금액만 찾는다 */
  const amount = new RegExp('(?<![0-9,])9' + ',?900(?![0-9])');
  const phrase = new RegExp('입문' + '\\s*상품');
  for (const [name, html] of [['1호기', v1], ['2호기', v2]]) {
    assert.doesNotMatch(html, amount, name);
    assert.doesNotMatch(html, phrase, name);
  }
});

test('(6) taste_submit 은 funnelEvent 로만 나가고 생년월일을 싣지 않는다', () => {
  assert.match(bodyOf(v1, 'track'), /action\s*:\s*'funnelEvent'/);
  const tp = bodyOf(v1, 'tpSubmit');
  const call = tp.match(/track\('taste_submit',\s*\{\s*meta:\{([^}]*)\}\s*\}\)/);
  assert.ok(call, 'tpSubmit 안에 taste_submit 호출이 있어야 합니다');
  assert.deepStrictEqual(call[1].split(',').map((x) => x.split(':')[0].trim()), ['menu', 'calendar', 'time_unknown']);
  assert.doesNotMatch(tp, /\bpost\(|\bfetch\(|sendBeacon|action\s*:/);
});

test('(7) 2호기 KW 에 십성 10키와 문장이 모두 있다', () => {
  const src = v2.match(/var KW = (\{[\s\S]*?\n  \});/)[1];
  const KW = new Function('return ' + src)();
  assert.deepStrictEqual(Object.keys(KW).sort(), ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'].sort());
  for (const k of Object.keys(KW)) assert.ok(KW[k].kw && KW[k].line, k);
});

test('(8) 두 페이지가 온전히 열리고 닫히며 스크립트 문법이 맞다', () => {
  for (const html of [v1, v2]) {
    assert.match(html, /^\s*(?:<!doctype html>\s*)?<html[\s>]/i);
    assert.match(html, /<\/html>\s*$/i);
    for (const m of html.matchAll(/<script(?![^>]*\b(?:src|type)=)[^>]*>([\s\S]*?)<\/script>/g)) new Function(m[1]);
  }
});
