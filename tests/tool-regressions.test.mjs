import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { formatBeijingDate, parseDateTime } from '../src/lib/time.mjs';
import { explainCron } from '../src/lib/cron.mjs';

test('Beijing output and explicit date parsing do not depend on browser timezone', () => {
  assert.equal(formatBeijingDate(new Date(0)), '1970-01-01 08:00:00');
  const expected = '2024-01-01T00:00:00.000Z';
  for (const value of ['2024-01-01 08:00:00', '2024-01-01T08:00:00+08:00', '2024-01-01T00:00:00Z']) {
    assert.equal(parseDateTime(value, 'beijing').toISOString(), expected);
  }
  assert.equal(parseDateTime('2024-01-01 00:00:00', 'utc').toISOString(), expected);
  assert.equal(parseDateTime('2024-01-01T00:00:00-05:00', 'beijing').toISOString(), '2024-01-01T05:00:00.000Z');
  assert.equal(parseDateTime('2024-02-29 12:30:01.5', 'utc').getUTCMilliseconds(), 500);
});

test('date parser rejects silently normalized invalid dates and times', () => {
  for (const value of ['2023-02-29 00:00:00', '2024-04-31 00:00:00', '2024-01-01 24:00:00', '2024-01-01T00:00:00+99:00', 'not-a-date']) {
    assert.throws(() => parseDateTime(value));
  }
});

test('cron checks every field and does not mislabel constrained schedules', () => {
  assert.match(explainCron('0 9 * * 1-5'), /每周一至周五 09:00/);
  assert.match(explainCron('0 0 1 * *'), /每月 1 日 00:00/);
  assert.match(explainCron('0 2 * 1 *'), /月：1/);
  assert.doesNotMatch(explainCron('* * 1 1 *'), /每分钟执行一次/);
  assert.match(explainCron('0 9 1 * 1'), /日与周任一匹配/);
  for (const invalid of ['60 * * * *', '0 24 * * *', '*/0 * * * *', '0 0 0 * *', '0 0 * 13 *', '0 0 * * 8', '0 0 * * ?', '0 0 0 * * *', '0 0 * * 5-1']) {
    assert.match(explainCron(invalid), /错误|超出|仅支持/, invalid);
  }
  assert.match(explainCron('*/15 9-17 * * 1,3,5'), /语法有效/);
});

function setupJsonTool() {
  const elements = new Map();
  const createElement = () => ({
    value: '', textContent: '', style: {}, dataset: {}, children: [],
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    addEventListener() {}, setAttribute() {}, querySelectorAll() { return []; },
    appendChild(child) { this.children.push(child); return child; },
  });
  const get = id => {
    if (!elements.has(id)) elements.set(id, createElement());
    return elements.get(id);
  };
  const context = vm.createContext({
    document: { getElementById: get, querySelectorAll() { return []; }, createElement, createElementNS: createElement, addEventListener() {} },
    window: { showToast() {}, addEventListener() {} }, performance,
  });
  const source = fs.readFileSync(new URL('../src/pages/tools/json-formatter.astro', import.meta.url), 'utf8');
  const script = source.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];
  vm.runInContext(script, context);
  return { context, get };
}

test('JSON formatting preserves punctuation inside strings and rejects invalid JSON', () => {
  const { context, get } = setupJsonTool();
  const raw = JSON.stringify({ text: "developer's notes ,}", enabled: true });
  get('json-input').value = raw;
  vm.runInContext('handleFormat(2)', context);
  assert.deepEqual(JSON.parse(get('json-output').value), JSON.parse(raw));
  assert.match(get('json-status-msg').textContent, /校验成功/);
  get('json-output').value = '';
  get('json-input').value = '{"text":"keep ,}",}';
  vm.runInContext('handleFormat(2)', context);
  assert.match(get('json-status-msg').textContent, /语法错误/);
  assert.equal(get('json-output').value, '');
});

test('preserve number tokens across formatting, minification, sorting and tree view', () => {
  const { context, get } = setupJsonTool();
  const raw = '{"z":[1859234567890123456,-0,1.200,1e+400],"0":"id \\"123\\"","a":-9007199254740993}';
  get('json-input').value = raw;
  for (const action of ['handleFormat(4)', 'handleMinify()', 'handleSortKeys()']) {
    vm.runInContext(action, context);
    const output = get('json-output').value;
    assert.match(output, /1859234567890123456,\s*-0,\s*1\.200,\s*1e\+400/);
    assert.ok(output.includes('-9007199254740993'));
    assert.equal(JSON.parse(output)['0'], 'id "123"');
    if (action === 'handleMinify()') assert.equal(output, raw);
    if (action === 'handleSortKeys()') assert.ok(output.indexOf('"a"') < output.indexOf('"z"'));
    const number = vm.runInContext("buildJsonNode(currentParsedObject.z[0]).children[0].children[0].textContent", context);
    assert.equal(number, '1859234567890123456');
  }
  get('json-input').value = '[01]';
  vm.runInContext('handleMinify()', context);
  assert.match(get('json-status-msg').textContent, /语法错误/);
});

test('JSON key sorting preserves special property names', () => {
  const { context } = setupJsonTool();
  const result = vm.runInContext('JSON.stringify(sortObjectKeys(JSON.parse(\'{"name":"demo","__proto__":{"a":1}}\')))', context);
  assert.deepEqual(JSON.parse(result), JSON.parse('{"__proto__":{"a":1},"name":"demo"}'));
});
