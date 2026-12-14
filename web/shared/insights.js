/* Profile insights: turns the app's own match history (GET /api/profile) into the numbers the
   Profile tab and the "after the match" overlay show. Pure functions, no drawing.
   Written without ?. and ?? so older OBS browser sources can run it too. */
(function (global) {
  'use strict';

  var DAY = 86400000, SESSION_GAP = 40 * 60000;

  function num(v, d) { v = Number(v); return v === v && isFinite(v) ? v : d; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function pct(a, b) { return b ? a / b : null; }
  function dayKey(t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayStart(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }

  // Finished ranked matches (best of 3), oldest first.
  function ranked(P) {
    return ((P && P.matches) || []).filter(function (m) { return m.rk && !m.live && (m.r === 'w' || m.r === 'l') && String(m.seq || '').length >= 2; });
  }
  // The other players' Elo at the time of the match, when the app looked them up.
  function sideElo(list, rep) {
    var s = 0, n = 0;
    (list || []).forEach(function (p) { var x = rep && rep.p && rep.p[p.t]; if (x && x.e != null) { s += Number(x.e); n++; } });
    return n ? { avg: s / n, n: n } : null;
  }

  /* ---------- one match ---------- */

  // A 1-10 score for one ranked match, with the badges it earned.
  // eloNow: the player's Elo, used when the Elo before the match is unknown.
  function matchScore(m, rep, eloNow) {
    var seq = String(m.seq || ''), win = m.r === 'w', badges = [];
    var s = win ? 6 : 3;
    if (win && seq === 'ww') { s += 1.5; badges.push('clean'); }
    if (win && seq === 'lww') { s += 1.2; badges.push('comeback'); }
    if (win && seq.length === 3 && seq !== 'lww') { s += 0.6; badges.push('decider'); }
    if (!win && seq === 'll') s -= 1;
    if (!win && seq.length === 3) s += 0.7; // took a round
    var rounds = seq.length;
    if (m.ss && m.st > 0) {
      s += Math.min(2, m.st * (rounds === 2 ? 1 : 0.75));
      if (m.st * 2 >= rounds) badges.push('star');
    }
    var me = m.eb != null ? Number(m.eb) : eloNow != null ? Number(eloNow) : null;
    var foes = sideElo(m.f, rep), mates = sideElo(m.m, rep), diff = null;
    if (foes && me != null) {
      diff = foes.avg - me;
      if (win && diff >= 75) { s += diff >= 200 ? 1.2 : 0.8; badges.push('stronger'); }
      if (!win && diff >= 150) s += 0.8; // lost to much stronger players: not a bad game
      if (!win && diff <= -150) s -= 0.5;
    }
    return { score: Math.round(clamp(s, 1, 10)), badges: badges, foes: foes, mates: mates, diff: diff, me: me };
  }

  /* ---------- skills (player DNA) ---------- */

  // How a ratio compares with what a coin toss would give, as 0-100 (50 = like a coin toss).
  function skill(rate, base, k, n, min) {
    if (rate == null || n < min) return { v: null, rate: rate, n: n, min: min };
    return { v: Math.round(clamp(50 + (rate - base) * k, 0, 100)), rate: rate, n: n, min: min };
  }
  function dna(P, last) {
    var ms = ranked(P);
    if (last && ms.length > last) ms = ms.slice(ms.length - last);
    var w1 = 0, w1clean = 0, l1 = 0, l1won = 0, three = 0, threeWon = 0, starR = 0, starSeen = 0;
    ms.forEach(function (m) {
      var seq = String(m.seq);
      if (seq[0] === 'w') { w1++; if (seq === 'ww') w1clean++; }
      if (seq[0] === 'l') { l1++; if (m.r === 'w') l1won++; }
      if (seq.length === 3) { three++; if (m.r === 'w') threeWon++; }
      if (m.ss) { starSeen += seq.length; starR += num(m.st, 0); }
    });
    // after a loss vs overall
    var all = 0, allW = 0, afterL = 0, afterLW = 0;
    var sess = sessions(P, ms);
    var early = 0, earlyW = 0, late = 0, lateW = 0;
    sess.forEach(function (s) {
      s.list.forEach(function (m, i) {
        all++; if (m.r === 'w') allW++;
        if (i > 0 && s.list[i - 1].r === 'l') { afterL++; if (m.r === 'w') afterLW++; }
        if (i < 5) { early++; if (m.r === 'w') earlyW++; } else { late++; if (m.r === 'w') lateW++; }
      });
    });
    var wr = pct(allW, all);
    // brawler pool: how many brawlers really share the games (from the spread of the last 60 matches)
    var pool = {}, recent = ms.slice(-60), ent = 0;
    recent.forEach(function (m) { if (m.b) pool[m.b] = (pool[m.b] || 0) + 1; });
    var n = 0; for (var k in pool) n += pool[k];
    for (var k2 in pool) { var q = pool[k2] / n; ent -= q * Math.log(q); }
    var eff = n ? Math.exp(ent) : 0;
    var out = {
      close: skill(pct(w1clean, w1), 0.5, 160, w1, 6),
      comeback: skill(pct(l1won, l1), 0.25, 160, l1, 6),
      decider: skill(pct(threeWon, three), 0.5, 160, three, 5),
      star: skill(pct(starR, starSeen), 1 / 6, 150, starSeen, 12),
      tilt: skill(afterL >= 5 && wr != null ? 0.5 + (afterLW / afterL - wr) : null, 0.5, 250, afterL, 6),
      stamina: skill(late >= 5 && early >= 5 ? 0.5 + (lateW / late - earlyW / early) : null, 0.5, 250, late, 6),
      pool: n >= 10 ? { v: Math.round(clamp(eff * 12.5, 0, 100)), rate: eff, n: n, min: 10 } : { v: null, rate: eff, n: n, min: 10 }
    };
    var weakest = null;
    for (var key in out) if (out[key].v != null && (weakest == null || out[key].v < out[weakest].v)) weakest = key;
    var strongest = null;
    for (var key2 in out) if (out[key2].v != null && (strongest == null || out[key2].v > out[strongest].v)) strongest = key2;
    return { skills: out, order: ['close', 'comeback', 'decider', 'star', 'tilt', 'stamina', 'pool'], weakest: weakest, strongest: strongest, games: ms.length, winrate: wr };
  }

  /* ---------- who beats you ---------- */

  function tally(map, key, m) {
    if (!key) return;
    var x = map[key] || (map[key] = { k: key, g: 0, w: 0, d: 0, dn: 0, last: 0 });
    x.g++; if (m.r === 'w') x.w++;
    if (m.d != null) { x.d += Number(m.d); x.dn++; }
    if (m.t > x.last) x.last = m.t;
  }
  function list(map, min) {
    var out = [];
    for (var k in map) if (map[k].g >= (min || 1)) { map[k].wr = map[k].w / map[k].g; out.push(map[k]); }
    return out;
  }
  function counters(P, min) {
    var foes = {}, mates = {};
    ranked(P).forEach(function (m) {
      var seenF = {}, seenM = {};
      (m.f || []).forEach(function (p) { if (p.b && !seenF[p.b]) { seenF[p.b] = 1; tally(foes, p.b, m); } });
      (m.m || []).forEach(function (p) { if (p.b && !seenM[p.b]) { seenM[p.b] = 1; tally(mates, p.b, m); } });
    });
    min = min || 3;
    var f = list(foes, min), t = list(mates, min);
    f.sort(function (a, b) { return a.wr - b.wr || b.g - a.g; });
    t.sort(function (a, b) { return b.wr - a.wr || b.g - a.g; });
    return { foes: f, mates: t, seenFoes: Object.keys(foes).length };
  }
  function groupBy(P, field, onlyRanked) {
    var map = {};
    (onlyRanked === false ? ((P && P.matches) || []).filter(function (m) { return !m.live; }) : ranked(P)).forEach(function (m) { tally(map, m[field], m); });
    var out = list(map, 1);
    out.sort(function (a, b) { return b.g - a.g; });
    return out;
  }

  /* ---------- time ---------- */

  function hours(P) {
    var h = [];
    for (var i = 0; i < 24; i++) h.push({ g: 0, w: 0 });
    ranked(P).forEach(function (m) { var x = h[new Date(m.t).getHours()]; x.g++; if (m.r === 'w') x.w++; });
    return h;
  }
  // Win rate of the next match after 0, 1, 2 and 3+ losses in a row (inside one session).
  function afterLosses(P) {
    var b = [{ g: 0, w: 0 }, { g: 0, w: 0 }, { g: 0, w: 0 }, { g: 0, w: 0 }];
    sessions(P).forEach(function (s) {
      var run = 0;
      s.list.forEach(function (m) {
        var x = b[Math.min(3, run)]; x.g++; if (m.r === 'w') x.w++;
        run = m.r === 'l' ? run + 1 : 0;
      });
    });
    return b;
  }

  // Sessions: ranked matches with less than 40 minutes between them.
  function sessions(P, ms) {
    ms = ms || ranked(P);
    var out = [], cur = null;
    ms.forEach(function (m) {
      var start = m.t - num(m.dur, 0) * 1000;
      if (!cur || start - cur.end > SESSION_GAP) { cur = { start: start, end: m.t, list: [] }; out.push(cur); }
      cur.list.push(m); cur.end = m.t;
    });
    out.forEach(function (s) {
      s.w = s.list.filter(function (m) { return m.r === 'w'; }).length; s.l = s.list.length - s.w;
      s.delta = 0; s.known = 0;
      var run = 0, peak = 0;
      s.list.forEach(function (m) { if (m.d != null) { s.delta += Number(m.d); s.known++; run += Number(m.d); if (run > peak) peak = run; } });
      s.peak = peak;
      var first = s.list.filter(function (m) { return m.eb != null; })[0];
      s.startElo = first ? Number(first.eb) : null;
    });
    return out;
  }
  // Ghost line: the average path of Elo through a session, match by match (from the last 20 sessions of 3+ matches).
  function ghost(P, len) {
    var ss = sessions(P).filter(function (s) { return s.list.length >= 3 && s.known >= s.list.length * 0.6; }).slice(-21);
    if (ss.length && ss[ss.length - 1].end > num(P && P.now, Date.now()) - SESSION_GAP) ss = ss.slice(0, -1); // not the running one
    ss = ss.slice(-20);
    if (ss.length < 3) return null;
    len = len || 15;
    var sum = [], cnt = [];
    for (var i = 0; i <= len; i++) { sum.push(0); cnt.push(0); }
    ss.forEach(function (s) {
      var run = 0;
      sum[0] += 0; cnt[0]++;
      for (var j = 0; j < len; j++) {
        var m = s.list[j];
        if (m && m.d != null) run += Number(m.d);
        sum[j + 1] += run; cnt[j + 1]++; // after the session ended its line stays flat
      }
    });
    return { pts: sum.map(function (v, i) { return v / cnt[i]; }), n: ss.length };
  }
  // The running session (ranked matches less than 40 minutes apart, the last one recent).
  function currentSession(P) {
    var ss = sessions(P), s = ss[ss.length - 1];
    if (!s || num(P.now, Date.now()) - s.end > SESSION_GAP) return null;
    return s;
  }

  // Daily Elo change from the app's Elo updates (season resets and gaps don't count).
  function calendar(P, days) {
    days = days || 120;
    var now = num(P && P.now, Date.now()), from = dayStart(now) - (days - 1) * DAY, map = {};
    var polls = (P && P.polls) || [];
    for (var i = 1; i < polls.length; i++) {
      var p = polls[i], q = polls[i - 1];
      if (!p[2] || p[0] < from) continue;
      var d = p[1] - q[1];
      if (Math.abs(d) > 200) continue;
      var k = dayKey(p[0]), x = map[k] || (map[k] = { d: 0, g: 0, w: 0 });
      x.d += d;
    }
    ((P && P.matches) || []).forEach(function (m) {
      if (!m.rk || m.live || m.t < from) return;
      var k = dayKey(m.t), x = map[k] || (map[k] = { d: 0, g: 0, w: 0 });
      x.g++; if (m.r === 'w') x.w++;
    });
    var out = [];
    for (var t = from; t <= now; t += DAY) {
      var key = dayKey(t + 3600000); // +1h: days that are 23h long at a clock change
      out.push({ t: t, k: key, d: (map[key] || {}).d || 0, g: (map[key] || {}).g || 0, w: (map[key] || {}).w || 0 });
    }
    return out;
  }

  // Elo points from a moment on: [time, elo].
  function eloSeries(P, from) {
    var out = [];
    ((P && P.polls) || []).forEach(function (p) { if (p[0] >= (from || 0)) out.push([p[0], p[1]]); });
    return out;
  }
  // Moments the rank went up, from the Elo series.
  function rankUps(series, RANKS) {
    var out = [], idx = function (e) { var r = -1; for (var i = 0; i < RANKS.length; i++) if (e >= RANKS[i][1]) r = i; return r; };
    for (var i = 1; i < series.length; i++) {
      var a = idx(series[i - 1][1]), b = idx(series[i][1]);
      if (b > a && series[i][1] - series[i - 1][1] <= 200) out.push({ t: series[i][0], elo: series[i][1], rank: b });
    }
    return out;
  }

  /* ---------- records ---------- */

  function records(P) {
    var ms = ranked(P), r = { games: ms.length };
    var run = 0, best = 0, lrun = 0, worst = 0;
    ms.forEach(function (m) {
      if (m.r === 'w') { run++; lrun = 0; } else { lrun++; run = 0; }
      if (run > best) best = run;
      if (lrun > worst) worst = lrun;
    });
    r.winStreak = best; r.lossStreak = worst;
    r.flawless = ms.filter(function (m) { return m.seq === 'ww'; }).length;
    r.comebacks = ms.filter(function (m) { return m.seq === 'lww'; }).length;
    var ss = sessions(P, ms), bs = null, ls = null;
    ss.forEach(function (s) {
      if (s.known && (!bs || s.delta > bs.delta)) bs = s;
      if (!ls || s.list.length > ls.list.length) ls = s;
    });
    r.bestSession = bs; r.longestSession = ls;
    var cal = calendar(P, 3650), bd = null, md = null;
    cal.forEach(function (d) { if (d.d && (!bd || d.d > bd.d)) bd = d; if (d.g && (!md || d.g > md.g)) md = d; });
    r.bestDay = bd; r.busiestDay = md;
    var peak = null;
    ((P && P.polls) || []).forEach(function (p) { if (!peak || p[1] > peak[1]) peak = p; });
    r.peak = peak;
    var big = null;
    ms.forEach(function (m) { if (m.d != null && (!big || m.d > big.d)) big = m; });
    r.bigWin = big;
    return r;
  }

  /* ---------- goal & pace ---------- */

  function pace(P, eloNow, goalElo, goalDate) {
    var ms = ranked(P).slice(-60), w = 0, nw = 0, l = 0, nl = 0, wins = 0;
    ms.forEach(function (m) {
      if (m.r === 'w') wins++;
      if (m.d == null) return;
      if (m.d > 0) { w += m.d; nw++; } else if (m.d < 0) { l += m.d; nl++; }
    });
    var out = { avgWin: nw ? w / nw : null, avgLoss: nl ? l / nl : null, wr: ms.length ? wins / ms.length : null, n: ms.length };
    // Elo per day: the last 14 days that had games
    var cal = calendar(P, 60).filter(function (d) { return d.g > 0; }).slice(-14);
    out.perDay = cal.length >= 3 ? cal.reduce(function (a, d) { return a + d.d; }, 0) / cal.length : null;
    out.perMatch = out.avgWin != null && out.avgLoss != null && out.wr != null ? out.wr * out.avgWin + (1 - out.wr) * out.avgLoss : null;
    if (goalElo > 0 && eloNow != null) {
      out.left = goalElo - eloNow;
      out.winsStraight = out.avgWin ? Math.ceil(Math.max(0, out.left) / out.avgWin) : null;
      out.matches = out.perMatch > 0 ? Math.ceil(Math.max(0, out.left) / out.perMatch) : null;
      if (goalDate) {
        var end = new Date(goalDate + 'T23:59:59').getTime(), now = num(P && P.now, Date.now());
        out.daysLeft = Math.max(0, Math.ceil((end - now) / DAY));
        out.needPerDay = out.daysLeft > 0 ? out.left / out.daysLeft : null;
        out.onTrack = out.left <= 0 || (out.perDay != null && out.needPerDay != null && out.perDay >= out.needPerDay);
      }
      if (out.perDay > 0 && out.left > 0) out.eta = num(P && P.now, Date.now()) + Math.ceil(out.left / out.perDay) * DAY;
    }
    return out;
  }

  /* ---------- Wrapped & player card ---------- */

  function wrapped(P, from, to) {
    var sub = { matches: ((P && P.matches) || []).filter(function (m) { return m.t >= from && m.t <= to; }), polls: ((P && P.polls) || []).filter(function (p) { return p[0] >= from && p[0] <= to; }), now: to };
    var ms = ranked(sub), br = groupBy(sub, 'b'), maps = groupBy(sub, 'map'), ss = sessions(sub, ms), rec = records(sub);
    var w = ms.filter(function (m) { return m.r === 'w'; }).length;
    var first = sub.polls[0], last = sub.polls[sub.polls.length - 1];
    var hrs = hours(sub), bestH = null;
    hrs.forEach(function (h, i) { if (h.g >= 3 && (bestH == null || h.w / h.g > hrs[bestH].w / hrs[bestH].g)) bestH = i; });
    var time = 0; ms.forEach(function (m) { time += num(m.dur, 0); });
    var bestMap = maps.filter(function (m) { return m.g >= 3; }).sort(function (a, b) { return b.wr - a.wr; })[0] || null;
    return { games: ms.length, wins: w, losses: ms.length - w, wr: ms.length ? w / ms.length : null, startElo: first ? first[1] : null, endElo: last ? last[1] : null,
      peak: rec.peak, brawler: br[0] || null, brawlers: br.length, bestMap: bestMap, sessions: ss.length, bestHour: bestH, seconds: time,
      flawless: rec.flawless, comebacks: rec.comebacks, winStreak: rec.winStreak, bestSession: rec.bestSession, dna: dna(sub) };
  }

  // FIFA-style ratings: six skills and an overall, 40-99.
  function card(P, eloNow) {
    var d = dna(P, 150), s = d.skills, val = function (k) { return s[k].v == null ? null : Math.round(40 + s[k].v * 0.59); };
    var keys = ['close', 'comeback', 'decider', 'star', 'tilt', 'stamina'], got = [];
    keys.forEach(function (k) { var v = val(k); if (v != null) got.push(v); });
    var skillAvg = got.length ? got.reduce(function (a, b) { return a + b; }, 0) / got.length : null;
    var rankPart = eloNow != null ? clamp(45 + eloNow / 11250 * 54, 40, 99) : null;
    var ovr = skillAvg != null && rankPart != null ? Math.round(skillAvg * 0.5 + rankPart * 0.5) : rankPart != null ? Math.round(rankPart) : null;
    var out = { ovr: ovr, stats: {} };
    keys.forEach(function (k) { out.stats[k] = val(k); });
    return out;
  }

  /* ---------- demo ---------- */

  // A made-up history to show the tab before there is any data.
  function demoProfile() {
    var now = Date.now(), seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var names = { 16000000: 'SHELLY', 16000001: 'COLT', 16000002: 'BULL', 16000003: 'BROCK', 16000004: 'RICO', 16000005: 'SPIKE', 16000006: 'BARLEY', 16000007: 'JESSIE', 16000008: 'NITA', 16000009: 'DYNAMIKE', 16000010: 'EL PRIMO', 16000011: 'MORTIS', 16000012: 'TARA', 16000013: 'POCO', 16000014: 'BO', 16000015: 'PIPER' };
    var ids = Object.keys(names).map(Number), mine = [16000003, 16000005, 16000015, 16000000, 16000014];
    var maps = [['brawlBall', 'Super Beach'], ['gemGrab', 'Hard Rock Mine'], ['knockout', 'Belle’s Rock'], ['heist', 'Safe Zone'], ['hotZone', 'Ring of Fire'], ['bounty', 'Shooting Star']];
    var elo = 4380, matches = [], polls = [], reps = {}, t = now - 58 * DAY;
    polls.push([t - 3600000, elo, 0]);
    while (t < now - 20 * 60000) {
      var day = new Date(t), h = day.getHours();
      if (h < 15 || rnd() < 0.55) { t += (1 + Math.floor(rnd() * 5)) * 3600000; continue; }
      var games = 3 + Math.floor(rnd() * 8);
      for (var g = 0; g < games && t < now - 20 * 60000; g++) {
        var strong = rnd() < 0.56 + (g < 6 ? 0.03 : -0.05);
        var seqs = strong ? (rnd() < 0.55 ? 'ww' : rnd() < 0.5 ? 'lww' : 'wlw') : (rnd() < 0.5 ? 'll' : rnd() < 0.5 ? 'wll' : 'lwl');
        var dur = seqs.length * 130, mp = maps[Math.floor(rnd() * maps.length)], b = mine[Math.floor(rnd() * rnd() * mine.length)];
        var r = seqs.slice(-1) === 'w' || seqs === 'lww' ? 'w' : 'l';
        if (seqs === 'wlw') r = 'w';
        var d = r === 'w' ? 14 + Math.floor(rnd() * 9) : -(11 + Math.floor(rnd() * 8));
        var key = 'demo' + matches.length, foes = [], mates = [];
        for (var k = 0; k < 3; k++) foes.push({ t: 'F' + matches.length + k, n: 'Player ' + (k + 1), b: ids[Math.floor(rnd() * ids.length)] });
        for (var k2 = 0; k2 < 2; k2++) mates.push({ t: 'M' + matches.length + k2, n: 'Mate ' + (k2 + 1), b: ids[Math.floor(rnd() * ids.length)] });
        if (rnd() < 0.3) foes[0].b = 16000011; // Mortis keeps beating us in the demo
        if (foes[0].b === 16000011 && rnd() < 0.5) { r = 'l'; seqs = 'll'; d = -15; }
        var st = 0; for (var q = 0; q < seqs.length; q++) if (seqs[q] === 'w' && rnd() < 0.42) st++;
        t += dur * 1000;
        var m = { k: key, t: t, r: r, rk: true, seq: seqs, mode: mp[0], map: mp[1], b: b, dur: dur, d: d, eb: elo, st: st, ss: true, m: mates, f: foes };
        matches.push(m);
        var rp = {};
        foes.concat(mates).forEach(function (p) { var e = Math.round(elo + (rnd() - 0.5) * 500); rp[p.t] = { e: e, r: '' }; });
        reps[key] = { p: rp };
        elo += d;
        polls.push([t + 30000, elo, 1]);
        t += (2 + Math.floor(rnd() * 4)) * 60000;
      }
      t += (4 + Math.floor(rnd() * 20)) * 3600000;
    }
    var friendPts = function (start, drift) { var pts = [], e = start; for (var x = now - 40 * DAY; x < now; x += DAY) { e += Math.round((rnd() - 0.42) * drift); pts.push([Math.floor(x / 1000), e]); } return pts; };
    var fa = friendPts(4600, 60), fb = friendPts(4200, 50);
    return {
      demo: true, now: now, since: now - 58 * DAY, matches: matches, polls: polls, names: names, reports: reps, goal: { elo: 5000, date: '' },
      friends: { QQQ: { n: 'Friend One', e: fa[fa.length - 1][1], pts: fa, at: new Date().toISOString() }, RRR: { n: 'Friend Two', e: fb[fb.length - 1][1], pts: fb, at: new Date().toISOString() } },
      events: [{ event: { mode: 'brawlBall', map: 'Super Beach' } }, { event: { mode: 'gemGrab', map: 'Hard Rock Mine' } }, { event: { mode: 'knockout', map: 'Belle’s Rock' } }, { event: { mode: 'heist', map: 'Safe Zone' } }],
      player: { tag: '#2Q0PLY8', name: 'BrawlStar', rankedElo: elo, highestAllTimeRankedElo: Math.max(elo, 5600), icon: { id: 28000000 }, trophies: 41250 }
    };
  }

  var api = {
    ranked: ranked, matchScore: matchScore, dna: dna, counters: counters, groupBy: groupBy, hours: hours, afterLosses: afterLosses,
    sessions: sessions, ghost: ghost, currentSession: currentSession, calendar: calendar, eloSeries: eloSeries, rankUps: rankUps,
    records: records, pace: pace, wrapped: wrapped, card: card, demoProfile: demoProfile, dayKey: dayKey, dayStart: dayStart, sideElo: sideElo, DAY: DAY
  };
  global.BOI = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
