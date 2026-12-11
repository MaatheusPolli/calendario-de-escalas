const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('dist/index.html', 'utf8');
const definition = html.match(/function isWork\(date,first,type\)\{[^}]+\}/);
assert.ok(definition, 'função de cálculo não encontrada');
const isWork = vm.runInNewContext(`(${definition[0]})`);
const date = day => new Date(2024, 1, day, 12);

test('12x36 alterna plantão e folga a partir do início', () => {
  assert.deepEqual([0, 1, 2, 3].map(day => isWork(date(day), date(1), '12x36')), [null, true, false, true]);
});
test('6x1 e 5x2 respeitam o ciclo semanal inclusive no mês seguinte', () => {
  assert.deepEqual([1, 6, 7, 8].map(day => isWork(date(day), date(1), '6x1')), [true, true, false, true]);
  assert.deepEqual([1, 5, 6, 7, 8].map(day => isWork(date(day), date(1), '5x2')), [true, true, false, false, true]);
  assert.equal(isWork(new Date(2024, 2, 1, 12), date(28), '12x36'), true);
});

test('monta o calendário sem depender de elementos globais implícitos', () => {
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1], listeners = {};
  const form = { addEventListener: (name, fn) => { listeners[name] = fn; } };
  const days = { html: [], set innerHTML(value) { this.html = []; }, insertAdjacentHTML(position, value) { this.html.push(value); } };
  const month = {}, start = {}, title = {}, explain = {}, scale = { value: '12x36' }, classes = new Set();
  const calendar = { classList: { add: name => classes.add(name), remove: name => classes.delete(name) } };
  const document = { querySelector: id => ({ '#form': form, '#days': days, '#month': month, '#start': start, '#title': title, '#explain': explain, '#scale': scale, '#calendar': calendar })[id] };
  vm.runInNewContext(script, { document });
  month.value = '2024-02'; start.value = '2024-02-01';
  listeners.submit({ preventDefault() {} });
  assert.equal(title.textContent, 'fevereiro de 2024');
  assert.match(explain.textContent, /12x36/);
  assert.equal(days.html.filter(value => value.includes('class="day ')).length, 29);
  assert.ok(classes.has('show'));
});
