const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

// Ugyanazt a motort és próbapadot futtatjuk, mint a böngésző, a DOM nélkül.
const html = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const engine = html.split('<script>')[1].split('/* ===== Felület')[0];
const { TASKS, rig, staticChecks } = runInNewContext(engine + '\n({ TASKS, rig, staticChecks })');
const stairs = TASKS.find(task => task.id === 'lepcsohaz');

function check(task, wires) {
  const r = rig(wires, { jumper: task.jumper });
  task.test(r);
  for (const result of r.res) assert.ok(result.ok, result.msg);
  const errors = staticChecks(wires).filter(x => x.kind === 'err');
  assert.equal(errors.length, 0, errors.map(x => x.msg).join('\n'));
}

for (const task of TASKS.filter(t => t.test)) {
  test(`Mintamegoldás: ${task.title}`, () => check(task, task.sol));
}

function neutralControl() {
  const wires = structuredClone(stairs.sol);
  wires.find(w => w.b === 'B1:1').a = 'N1:N';
  for (const w of wires) if (/^B[123]:1$/.test(w.b)) w.color = 'B';
  return wires;
}

test('A második minta nullával vezérel', () => {
  assert.equal(rig(stairs.neutralSol).press('B1').pot('LA:B'), 'N');
  assert.equal(staticChecks(stairs.neutralSol).length, 0);
  check(stairs, stairs.neutralSol);
});

test('A közös B bemeneten a fázis és a nulla nem keverhető', () => {
  const wires = neutralControl();
  Object.assign(wires.find(w => w.b === 'B3:1'), { a: 'LA:L', color: 'BR' });
  assert.ok(staticChecks(wires).some(x => x.kind === 'err'));
  assert.ok(rig(wires).press('B1').press('B3').tripped());
});

test('Nullával indítva is mindhárom gomb működik, a 4-es kimenet a fázist kapcsolja', () => {
  const wires = neutralControl();
  check(stairs, wires);
  const r = rig(wires).press('B1');
  assert.equal(r.pot('LA:B'), 'N');
  assert.equal(r.pot('LA:4'), 'L1');
  r.release('B1').wait(9000).tap('B2').wait(9900);
  assert.ok(r.lamp('H1'));
  assert.ok(!r.wait(100).lamp('H1'));
});

test('A nullás vezérlés felcserélt nyomógombkapcsokkal és Wagón át is szabályos', () => {
  const wires = neutralControl();
  wires.find(w => w.b === 'LA:B').b = 'WG1:1';
  wires.push({ a: 'WG1:2', b: 'LA:B', color: 'R' });
  for (const w of wires) for (const end of ['a', 'b']) {
    w[end] = w[end].replace(/^B2:(1|2)$/, (_, n) => `B2:${3 - n}`);
  }
  assert.equal(staticChecks(wires).length, 0);
  check(stairs, wires);
});

test('A B bemenet nem ad felmentést a fogyasztó nullájának kapcsolására', () => {
  const wires = neutralControl();
  wires.find(w => w.a === 'H1:N').b = 'B3:2';
  assert.ok(staticChecks(wires).some(x => x.kind === 'err'));
});

test('A kapcsolt nulla más áramkörben továbbra is hiba', () => {
  const wires = [{ a: 'N1:N', b: 'B1:1', color: 'B' }, { a: 'B1:2', b: 'H1:N', color: 'B' }];
  assert.ok(staticChecks(wires).some(x => x.kind === 'err'));
});

test('Védővezetővel nem indítható és nem táplálható az automata', () => {
  for (const end of ['B1:1', 'LA:N']) {
    const wires = neutralControl();
    const feed = wires.find(w => w.a === end || w.b === end);
    feed[feed.a === end ? 'b' : 'a'] = 'PE:PE';
    assert.ok(!rig(wires).tap('B1').lamp('H1'));
  }
});
