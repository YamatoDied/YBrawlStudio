// Checks for web/shared/insights.js. Run: node jstest/insights_test.js
'use strict';
const assert = require('assert');
const BOI = require('../web/shared/insights.js');
const MIN = 60000, now = Date.UTC(2026, 11, 14, 18, 0, 0);
let n = 0;
function m(o) { n++; return Object.assign({ k: 'm' + n, t: now - 100 * MIN + n * 5 * MIN, rk: true, r: 'w', seq: 'ww', mode: 'brawlBall', map: 'Super Beach', b: 1, dur: 240, d: 15, m: [], f: [] }, o); }
const t = (name, fn) => { try { fn(); console.log('ok  ', name); } catch (e) { console.log('FAIL', name, '\n', e.message); process.exitCode = 1; } };

t('ranked keeps finished ranked matches only', () => {
  const P = { matches: [m({}), m({ rk: false }), m({ live: true }), m({ seq: 'w' }), m({ r: 'l', seq: 'll' })] };
  assert.strictEqual(BOI.ranked(P).length, 2);
});
t('match score and badges', () => {
  const win = m({ seq: 'lww', st: 2, f: [{ t: 'A' }, { t: 'B' }, { t: 'C' }], eb: 4000 });
  const rep = { p: { A: { e: 4300 }, B: { e: 4300 }, C: { e: 4300 } } };
  const s = BOI.matchScore(win, rep, 4000);
  assert.ok(s.badges.includes('comeback'), 'comeback');
  assert.ok(s.badges.includes('stronger'), 'stronger');
  assert.ok(s.score >= 7 && s.score <= 10, 'score ' + s.score);
  const loss = BOI.matchScore(m({ r: 'l', seq: 'll', d: -15 }), null, 4000);
  assert.ok(loss.score <= 3, 'loss score ' + loss.score);
  assert.deepStrictEqual(loss.badges, []);
  assert.ok(BOI.matchScore(m({ seq: 'ww' }), null, 4000).badges.includes('clean'));
});
t('counters: the brawler that beats you comes first', () => {
  const ms = [];
  for (let i = 0; i < 6; i++) ms.push(m({ r: 'l', seq: 'll', f: [{ t: 'x', b: 9 }] }));
  for (let i = 0; i < 6; i++) ms.push(m({ r: 'w', seq: 'ww', f: [{ t: 'y', b: 8 }], m: [{ t: 'z', b: 7 }] }));
  const c = BOI.counters({ matches: ms }, 3);
  assert.strictEqual(c.foes[0].k, 9); assert.strictEqual(c.foes[0].wr, 0);
  assert.strictEqual(c.mates[0].k, 7); assert.strictEqual(c.mates[0].wr, 1);
});
t('sessions split on a 40 minute gap and sum Elo', () => {
  const ms = [m({ t: now - 300 * MIN, d: 10 }), m({ t: now - 295 * MIN, d: -5 }), m({ t: now - 100 * MIN, d: 20 })];
  const ss = BOI.sessions({ matches: ms });
  assert.strictEqual(ss.length, 2); assert.strictEqual(ss[0].delta, 5); assert.strictEqual(ss[0].w, 2);
});
t('calendar sums Elo per day and skips season resets', () => {
  const day = Date.UTC(2026, 11, 14, 12);
  const P = { now: day + MIN, polls: [[day - 3 * MIN, 1000, 0], [day - 2 * MIN, 1015, 1], [day - MIN, 1005, 1], [day, 500, 1]], matches: [m({ t: day - 2 * MIN }), m({ t: day - MIN, r: 'l', seq: 'll' })] };
  const last = BOI.calendar(P, 3).pop();
  assert.strictEqual(last.d, 5); assert.strictEqual(last.g, 2);
});
t('pace: wins in a row and matches at the current pace', () => {
  const ms = []; for (let i = 0; i < 10; i++) ms.push(m(i % 2 ? { r: 'l', seq: 'll', d: -10 } : { d: 20 }));
  const p = BOI.pace({ matches: ms, now }, 4000, 4100, '');
  assert.strictEqual(p.left, 100); assert.strictEqual(p.winsStraight, 5); assert.strictEqual(p.matches, 20);
});
t('DNA needs enough matches before it gives a value', () => {
  const d = BOI.dna({ matches: [m({})] });
  assert.strictEqual(d.skills.close.v, null);
  const demo = BOI.demoProfile(), dd = BOI.dna(demo);
  assert.ok(dd.order.every(k => dd.skills[k].v == null || (dd.skills[k].v >= 0 && dd.skills[k].v <= 100)));
  assert.ok(dd.weakest);
});
t('Wrapped and the player card from the demo', () => {
  const demo = BOI.demoProfile(), w = BOI.wrapped(demo, 0, demo.now);
  assert.strictEqual(w.games, BOI.ranked(demo).length); assert.strictEqual(w.wins + w.losses, w.games);
  const c = BOI.card(demo, 4800); assert.ok(c.ovr >= 40 && c.ovr <= 99);
});
t('rank-ups are found in an Elo series', () => {
  const R = [['A', 0], ['B', 100], ['C', 200]];
  const u = BOI.rankUps([[1, 90], [2, 110], [3, 105], [4, 205]], R);
  assert.deepStrictEqual(u.map(x => x.rank), [1, 2]);
});
