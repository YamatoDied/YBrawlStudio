/* Overlay renderer: turns an overlay layout (list of elements) plus Brawl Stars data into HTML.
   Used by the OBS overlay pages and by the studio's workshop canvas.
   Written without ?. and ?? so older OBS browser sources can run it too. */
(function (global) {
  'use strict';

  // Elo needed for each rank (fan guides, December 2026). The game API doesn't give the next rank's threshold.
  var RANKS = [
    ['BRONZE I', 0], ['BRONZE II', 250], ['BRONZE III', 500],
    ['SILVER I', 750], ['SILVER II', 1000], ['SILVER III', 1250],
    ['GOLD I', 1500], ['GOLD II', 2000], ['GOLD III', 2500],
    ['DIAMOND I', 3000], ['DIAMOND II', 3500], ['DIAMOND III', 4000],
    ['MYTHIC I', 4500], ['MYTHIC II', 5000], ['MYTHIC III', 5500],
    ['LEGENDARY I', 6000], ['LEGENDARY II', 6750], ['LEGENDARY III', 7500],
    ['MASTERS I', 8250], ['MASTERS II', 9250], ['MASTERS III', 10250],
    ['PRO', 11250]
  ];
  var COLORS = {
    // 1.1: taken from the new 2026 rank icons (fan kit emoji), so frames match the icon.
    BRONZE: ['#ff9a3c', '#923505'], SILVER: ['#8fb4ff', '#2a4fb8'], GOLD: ['#ffcc33', '#8a4a00'],
    DIAMOND: ['#3fb0ff', '#0a2fd9'], MYTHIC: ['#e45cff', '#7d0398'], LEGENDARY: ['#ff5a4a', '#9a0a12'],
    MASTERS: ['#7dff5a', '#0d7a2a'], PRO: ['#f2f2f7', '#4a4a58']
  };
  var CDN = 'https://cdn.brawlify.com/';

  var FONTS = [
    { id: 'Lilita One', css: "'Lilita One', 'Rubik', sans-serif" },
    { id: 'Rubik', css: "'Rubik', sans-serif", weight: 800 },
    { id: 'Russo One', css: "'Russo One', 'Rubik', sans-serif" },
    { id: 'Montserrat', css: "'Montserrat', sans-serif", weight: 800 },
    { id: 'Luckiest Guy', css: "'Luckiest Guy', 'Rubik', sans-serif" },
    { id: 'Bangers', css: "'Bangers', 'Rubik', sans-serif" },
    { id: 'Press Start 2P', css: "'Press Start 2P', monospace" },
    { id: 'Segoe UI', css: "'Segoe UI', Arial, sans-serif", weight: 700 },
    { id: 'Arial Black', css: "'Arial Black', Arial, sans-serif" },
    { id: 'Impact', css: "Impact, 'Arial Black', sans-serif" }
  ];

  // Words the overlay elements show by themselves.
  var WORDS = {
    uk: { locale: 'uk-UA', h: 'год', m: 'хв', max: 'МАКСИМАЛЬНИЙ РАНГ', newRank: 'НОВИЙ РАНГ!', none: 'ще немає рейтингових ігор', goalDone: 'ЦІЛЬ ДОСЯГНУТО!', rankup: 'Тут з’явиться святкування нового рангу', flawless: 'ЧИСТА ПЕРЕМОГА 2:0', yrs: 'р.',
      win: 'ПЕРЕМОГА', loss: 'ПОРАЗКА', foes: 'ело суперників', score: 'оцінка', reportHint: 'Тут на кілька секунд з’явиться звіт, коли закінчиться рейтинговий матч',
      b_clean: 'ЧИСТО 2:0', b_comeback: 'КАМБЕК', b_star: 'ЗІРКА МАТЧУ', b_stronger: 'ПОБИВ СИЛЬНІШИХ', b_decider: 'ВИГРАВ 3-Й РАУНД' },
    en: { locale: 'en-US', h: 'h', m: 'm', max: 'MAX RANK', newRank: 'NEW RANK!', none: 'no ranked games yet', goalDone: 'GOAL REACHED!', rankup: 'The new-rank celebration appears here', flawless: 'FLAWLESS 2-0', yrs: 'yrs',
      win: 'VICTORY', loss: 'DEFEAT', foes: 'opponents’ elo', score: 'score', reportHint: 'A report shows here for a few seconds when a ranked match ends',
      b_clean: 'CLEAN 2-0', b_comeback: 'COMEBACK', b_star: 'STAR PLAYER', b_stronger: 'BEAT STRONGER', b_decider: 'WON ROUND 3' }
  };

  // Data fields you can put into texts as {name}.
  var TOKENS = [
    ['name', 'Нік', 'Name'], ['rank', 'Ранг', 'Rank'], ['elo', 'Ело', 'Elo'],
    ['nextRank', 'Наступний ранг', 'Next rank'], ['toNext', 'Ело до наступного рангу', 'Elo to next rank'],
    ['eloChange', 'Зміна ело за сесію', 'Elo change this session'],
    ['bestRank', 'Найкращий ранг', 'Best rank'], ['bestElo', 'Рекорд ело', 'Best Elo'],
    ['trophies', 'Трофеї', 'Trophies'], ['trophyChange', 'Трофеї за сесію', 'Trophies this session'],
    ['bestTrophies', 'Рекорд трофеїв', 'Best trophies'], ['nextStep', 'Наступна тисяча трофеїв', 'Next 1000 trophies'], ['toStep', 'Трофеїв до наступної тисячі', 'Trophies to next 1000'],
    ['topBrawler', 'Найсильніший боєць', 'Top brawler'], ['topBrawlerTrophies', 'Кубки найсильнішого бійця', 'Top brawler trophies'],
    ['wins', 'Перемоги за сесію', 'Wins this session'], ['losses', 'Поразки за сесію', 'Losses this session'],
    ['rwins', 'Рейтингові перемоги за сесію', 'Ranked wins this session'], ['rlosses', 'Рейтингові поразки за сесію', 'Ranked losses this session'],
    ['games', 'Матчів за сесію', 'Matches this session'], ['winrate', '% перемог за сесію', 'Win % this session'],
    ['timeStream', 'Час у матчах за сесію', 'Time in matches this session'],
    ['gamesToday', 'Матчів сьогодні', 'Matches today'], ['winsToday', 'Перемог сьогодні', 'Wins today'],
    ['timeToday', 'Час у матчах сьогодні', 'Time in matches today'],
    ['gamesTotal', 'Матчів усього (з початку обліку)', 'Matches total (since tracking)'],
    ['timeTotal', 'Час у матчах усього (з початку обліку)', 'Time in matches total (since tracking)'],
    ['streak', 'Серія перемог', 'Win streak'], ['flawless', 'Перемог 2:0 за сесію', 'Flawless 2-0 wins this session'], ['lastBrawler', 'Останній боєць', 'Last brawler'],
    ['wins3v3', 'Перемоги 3x3', '3v3 wins'], ['winsSolo', 'Перемоги соло', 'Solo wins'], ['winsDuo', 'Перемоги дуо', 'Duo wins'],
    ['brawlerCount', 'Бійців відкрито', 'Brawlers unlocked'], ['fame', 'Слава', 'Fame'], ['fameTier', 'Рівень слави', 'Fame tier'],
    ['prestige', 'Престиж (усього)', 'Total prestige'], ['accountYear', 'Рік акаунту', 'Account year'], ['accountAge', 'Років на акаунті', 'Account age'],
    ['level', 'Рівень', 'Level'], ['club', 'Клуб', 'Club'], ['tag', 'Тег', 'Tag'],
    ['avgWin', 'Ело за перемогу (середнє)', 'Elo per win (average)'], ['avgLoss', 'Ело за поразку (середнє)', 'Elo per loss (average)'],
    ['winsToNext', 'Перемог до наступного рангу', 'Wins to next rank'],
    ['goalElo', 'Ціль ело (з вкладки «Профіль»)', 'Elo goal (from the Profile tab)'], ['toGoal', 'Ело до цілі', 'Elo to the goal'], ['winsToGoal', 'Перемог до цілі', 'Wins to the goal'],
    ['lastScore', 'Оцінка останнього матчу', 'Last match score']
  ];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function isHex(c) { return /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(String(c || '')); }
  function rgb(hex) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    var n = parseInt(h.slice(0, 6), 16);
    return isNaN(n) ? [255, 255, 255] : [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function mix(hex, t) { return 'rgb(' + rgb(hex).map(function (v) { return Math.round(v + (255 - v) * t); }).join(',') + ')'; }
  function alpha(hex, a) { return 'rgba(' + rgb(hex).join(',') + ',' + a + ')'; }
  function clampN(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function num(v, d) { v = Number(v); return v === v && isFinite(v) && v !== null ? v : d; }

  // ---------- data ----------

  function tagOf(t) { t = String(t || '').toUpperCase().replace(/[#\s]/g, ''); return t ? '#' + t : ''; }

  function rankIndexByName(name) {
    name = String(name || '').toUpperCase().replace(/\s+/g, ' ').trim()
      .replace(/ ([123])$/, function (m, d) { return ' ' + ['I', 'II', 'III'][d - 1]; });
    for (var i = 0; i < RANKS.length; i++) if (RANKS[i][0] === name) return i;
    return -1;
  }
  function rankIndexByElo(elo) {
    if (elo == null || !isFinite(elo)) return -1;
    for (var j = RANKS.length - 1; j >= 0; j--) if (elo >= RANKS[j][1]) return j;
    return 0;
  }
  function rankIndex(p) {
    var i = rankIndexByName(p.rankedRankName);
    if (i >= 0) return i;
    var n = Number(p.rankedRank);
    if (n >= 1 && n <= RANKS.length) return n - 1;
    return p.rankedElo == null ? -1 : rankIndexByElo(Number(p.rankedElo));
  }
  function rankColors(i) { return i < 0 || i == null ? COLORS.MYTHIC : COLORS[RANKS[i][0].split(' ')[0]] || COLORS.MYTHIC; }

  // Battle time "20261212T175412.000Z" -> milliseconds.
  function battleTime(s) {
    var m = /^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)/.exec(String(s || ''));
    return m ? Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : NaN;
  }
  function myBrawler(b, me) {
    var people = [].concat.apply(b.players || [], b.teams || []);
    for (var i = 0; i < people.length; i++) {
      var x = people[i];
      if (!x || !me || tagOf(x.tag) !== me) continue;
      var used = x.brawler || (x.brawlers || [])[0];
      return used && used.id ? { id: Number(used.id), name: String(used.name || '') } : null;
    }
    return null;
  }
  // w = win, l = loss, d = draw; showdown counts top 4 (solo) or top 2 (teams) as a win.
  function resultOf(item) {
    var b = item.battle || {};
    if (b.result) return b.result === 'victory' ? 'w' : b.result === 'defeat' ? 'l' : 'd';
    if (b.rank) {
      var solo = /solo/i.test(b.mode || (item.event && item.event.mode) || '') || !!b.players;
      return b.rank <= (solo ? 4 : 2) ? 'w' : 'l';
    }
    return null;
  }
  function groupOf(b) {
    var people = [].concat.apply(b.players || [], b.teams || []), tags = [];
    for (var i = 0; i < people.length; i++) if (people[i] && people[i].tag) tags.push(tagOf(people[i].tag));
    return tags.sort().join(',');
  }
  var ROUND_GAP = 8 * 60000; // longest pause between two rounds of one ranked match

  /* Matches, newest first. A ranked match is a best of 3, and the battle log lists each round on its own,
     so rounds with the same players, close in time, are joined until one side has 2 wins.
     The last round of a finished match is always won by the match winner.
     A 2-0 win is "flawless" (it gives bonus Elo). A match not decided yet in the last 10 minutes is "live". */
  function battles(log, tag, now, elo) {
    var me = tagOf(tag), rounds = [], items = (log && log.items) || [];
    // Elo a ranked match gave or took: the app works it out from the Elo before and after (the game's log
    // doesn't say), keyed by the time of the match's last round. No number when it isn't certain.
    function eloOf(t) { var v = elo && elo[String(t)]; return typeof v === 'number' && isFinite(v) && v !== 0 ? v : null; }
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!it || !it.battle) continue;
      var r = resultOf(it), t = battleTime(it.battleTime);
      if (!r || !isFinite(t)) continue;
      rounds.push({ t: t, r: r, ranked: /Ranked$/.test(it.battle.type || ''), b: myBrawler(it.battle, me), g: groupOf(it.battle), dur: Number(it.battle.duration) || 0, tc: Number(it.battle.trophyChange) || 0 });
    }
    rounds.sort(function (a, b) { return a.t - b.t; });
    var out = [], cur = null;
    function close() {
      if (!cur) return;
      if (cur.wins >= 2) cur.r = 'w'; else if (cur.losses >= 2) cur.r = 'l';
      cur.flawless = cur.r === 'w' && cur.wins === 2 && cur.losses === 0 && cur.rounds === 2;
      if (!cur.live) cur.delta = eloOf(cur.t);
      out.push(cur); cur = null;
    }
    for (var k = 0; k < rounds.length; k++) {
      var x = rounds[k];
      if (!x.ranked) { close(); out.push({ t: x.t, r: x.r, ranked: false, b: x.b, rounds: 1, wins: 0, losses: 0, flawless: false, live: false, dur: x.dur, delta: x.tc || null }); continue; }
      var join = cur && cur.wins < 2 && cur.losses < 2 && x.t - cur.t <= ROUND_GAP && x.t >= cur.t && (!x.g || !cur.g || x.g === cur.g);
      if (!join) { close(); cur = { ranked: true, rounds: 0, wins: 0, losses: 0, g: x.g, live: false, dur: 0 }; }
      cur.rounds++; cur.t = x.t; cur.r = x.r; cur.b = x.b || cur.b; cur.dur += x.dur;
      if (x.r === 'w') cur.wins++; else if (x.r === 'l') cur.losses++;
    }
    if (cur && cur.wins < 2 && cur.losses < 2 && (now == null ? Date.now() : now) - cur.t < 10 * 60000) cur.live = true;
    close();
    return out.reverse();
  }
  // "LUNAR III" -> "Lunar III": words in title case, roman numerals stay in capitals.
  function titleCase(s) {
    return String(s || '').split(/(\s+)/).map(function (w) {
      return /^[IVX]+$/i.test(w) ? w.toUpperCase() : w.toLowerCase().replace(/(^|[.-])([a-z])/g, function (m, a, c) { return a + c.toUpperCase(); });
    }).join('');
  }

  // Fame tiers (the game's names, lowest first) and the credits where each one starts.
  var FAME = [['global', 0], ['lunar', 6000], ['martian', 15600], ['saturnian', 29100], ['solar', 53100], ['meteoric', 89100], ['alien', 149100], ['starrforce', 299100]];
  var FAME_WORDS = [['STARR', 'starrforce'], ['ALIEN', 'alien'], ['METEOR', 'meteoric'], ['SOLAR', 'solar'], ['SUN', 'solar'], ['SATURN', 'saturnian'],
    ['MARTIAN', 'martian'], ['MARS', 'martian'], ['LUNAR', 'lunar'], ['MOON', 'lunar'], ['GLOBAL', 'global'], ['EARTH', 'global']];
  function fameKey(p) {
    if (!p) return null;
    var n = String(p.fameTierName || '').toUpperCase();
    for (var i = 0; i < FAME_WORDS.length; i++) if (n.indexOf(FAME_WORDS[i][0]) >= 0) return FAME_WORDS[i][1];
    var f = p.fame == null || p.fame === '' ? NaN : Number(p.fame);
    if (!isFinite(f) || f < 0) return null;
    var k = FAME[0][0];
    for (var j = 0; j < FAME.length; j++) if (f >= FAME[j][1]) k = FAME[j][0];
    return k;
  }
  // The fan kit has no picture for the Alien tier, so it shows none.
  function fameSrc(key) { return key && key !== 'alien' ? '/shared/fame/' + key + '.webp' : ''; }
  // Prestige of one brawler: the game's value, or one per 1000 trophies when the game gives none.
  function prestigeOf(b) {
    if (!b) return 0;
    if (b.prestigeLevel != null && isFinite(b.prestigeLevel)) return Math.max(0, Math.floor(Number(b.prestigeLevel)));
    return b.trophies != null && isFinite(b.trophies) ? Math.max(0, Math.floor(Number(b.trophies) / 1000)) : 0;
  }
  function prestigeBadge(n, size) {
    if (!(n > 0)) return '';
    return '<span class="bo-pr" style="width:' + Math.round(size) + 'px;height:' + Math.round(size) + 'px"><img src="/shared/prestige/' + Math.min(3, n) + '.webp" alt="">' +
      '<b style="font-size:' + Math.max(7, Math.round(size * 0.42)) + 'px">' + n + '</b></span>';
  }
  // A small rank picture that sits in front of a line of text ("Best 9 870" with the best rank's icon).
  // size: icon height in text heights (1.25 by default); a bigger icon stays centred on the letters.
  // One original fan-kit picture per tier (bronze ... pro); the tier number is written next to it, never drawn into the art.
  function rankSrc(i) { return '/shared/ranks/' + i + '.webp'; } // one picture per rank, the number is part of it
  function inlineRank(i, size) {
    if (i == null || i < 0) return '';
    var k = Number(size), st = '';
    if (isFinite(k) && k > 0 && k !== 1.25) { k = Math.max(0.8, Math.min(3, k)); st = ' style="height:' + k + 'em;vertical-align:' + (Math.round((0.35 - k / 2) * 100) / 100) + 'em"'; }
    return '<img class="bo-ri"' + st + ' src="' + rankSrc(i) + '" alt="">';
  }
  function textRank(p, info) {
    var r = info.rank;
    if (!p.rankIcon || !r) return '';
    return inlineRank(p.rankIcon === 'best' ? r.best : p.rankIcon === 'next' ? r.next : r.index, p.riSize);
  }

  // How many times bigger the OBS picture is than the overlay's own size (1x to 4x).
  function outScale(o) { var k = Number(o && o.scale); return isFinite(k) && k > 0 ? Math.max(0.25, Math.min(4, k)) : 1; }
  function outSize(o) { var k = outScale(o); return { w: Math.round(num(o && o.w, 500) * k), h: Math.round(num(o && o.h, 300) * k), k: k }; }

  // Everything the elements need, worked out once per update.
  function computeInfo(data, lang) {
    var W = WORDS[lang] || WORDS.uk;
    var p = data && data.player;
    var fmt = function (n) { return n == null || !isFinite(n) ? '—' : Number(n).toLocaleString(W.locale); };
    var info = { ok: !!p, words: W, lang: lang, tokens: {}, raw: {}, fmt: fmt, player: p, battles: [] };
    if (!p) return info;
    var sign = function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(Math.abs(n)); };
    var i = rankIndex(p), elo = p.rankedElo == null ? null : Number(p.rankedElo), last = i === RANKS.length - 1;
    var from = i >= 0 ? RANKS[i][1] : 0, to = i >= 0 && !last ? RANKS[i + 1][1] : null;
    var sess = data.session || {}, start = new Date(sess.start || 0).getTime();
    var all = battles(data.log, p.tag || data.tag, data.now, data.elo);
    var done = all.filter(function (b) { return !b.live; });
    var inSession = done.filter(function (b) { return b.t >= start; });
    var flawless = inSession.filter(function (b) { return b.flawless; }).length;
    var wins = inSession.filter(function (b) { return b.r === 'w'; }).length;
    var losses = inSession.filter(function (b) { return b.r === 'l'; }).length;
    var streak = 0;
    for (var k = 0; k < done.length && done[k].r !== 'l'; k++) if (done[k].r === 'w') streak++;
    // the log is cut at 25 rounds: a streak that reaches its oldest match may be longer ("8+")
    var logFull = ((data.log && data.log.items) || []).length >= 25;
    var streakOpen = logFull && streak > 0 && k >= done.length;
    var bestElo = p.highestAllTimeRankedElo == null ? null : Number(p.highestAllTimeRankedElo);
    var bestI = rankIndexByName(p.highestAllTimeRankedRankName);
    if (bestI < 0) bestI = rankIndexByElo(bestElo);
    var eloChange = elo != null && sess.startElo != null ? elo - sess.startElo : null;
    var trophyChange = p.trophies != null && sess.startTrophies != null ? p.trophies - sess.startTrophies : null;

    info.rank = {
      index: i, name: i >= 0 ? RANKS[i][0] : '—', colors: rankColors(i), elo: elo, last: last,
      part: i < 0 || elo == null ? 0 : last ? 1 : Math.max(0, Math.min(1, (elo - from) / (to - from))),
      next: i >= 0 && !last ? i + 1 : null, best: bestI
    };
    info.battles = all; info.flawless = flawless; info.logFull = logFull;
    info.raw = { elo: elo, trophies: p.trophies, eloChange: eloChange, trophyChange: trophyChange };
    // The app's own battle history (server) knows more than the last 25 battles, so prefer it.
    var st = data.stats, cnt = function (c) { return c || { games: 0, wins: 0, losses: 0, seconds: 0 }; };
    var stream = st ? cnt(st.stream) : { games: inSession.length, wins: wins, losses: losses, seconds: 0 };
    var rk = inSession.filter(function (b) { return b.ranked; });
    var rwins = rk.filter(function (b) { return b.r === 'w'; }).length, rlosses = rk.filter(function (b) { return b.r === 'l'; }).length;
    if (st) { wins = stream.wins; losses = stream.losses; flawless = stream.flawless || 0; rwins = stream.rwins || 0; rlosses = stream.rlosses || 0; }
    var dur = function (sec) {
      var mins = Math.round((sec || 0) / 60), hh = Math.floor(mins / 60);
      return hh ? hh + ' ' + W.h + ' ' + (mins % 60) + ' ' + W.m : mins + ' ' + W.m;
    };
    var games = wins + losses;
    // trophies: progress inside the current thousand (e.g. 41 250 → 42 000)
    var tr = p.trophies == null || !isFinite(p.trophies) ? null : Number(p.trophies), stepTo = tr == null ? 0 : (Math.floor(tr / 1000) + 1) * 1000;
    var top = null;
    (p.brawlers || []).forEach(function (b) { if (b && (!top || num(b.trophies, 0) > num(top.trophies, 0))) top = b; });
    info.stats = st;
    info.fameKey = fameKey(p);
    info.tokens = {
      name: p.name || '', tag: tagOf(p.tag), rank: info.rank.name, elo: fmt(elo),
      nextRank: info.rank.next != null ? RANKS[info.rank.next][0] : W.max,
      toNext: to != null && elo != null ? fmt(Math.max(0, to - elo)) : '0',
      bestRank: bestI >= 0 ? RANKS[bestI][0] : '—', bestElo: fmt(bestElo),
      eloChange: eloChange == null ? '0' : sign(eloChange),
      trophies: fmt(p.trophies), bestTrophies: fmt(p.highestTrophies),
      trophyChange: trophyChange == null ? '0' : sign(trophyChange),
      wins: String(wins), losses: String(losses), rwins: String(rwins), rlosses: String(rlosses), games: String(stream.games), timeStream: dur(stream.seconds),
      gamesToday: String(cnt(st && st.today).games), winsToday: String(cnt(st && st.today).wins), timeToday: dur(cnt(st && st.today).seconds),
      gamesTotal: fmt(cnt(st && st.total).games), timeTotal: dur(cnt(st && st.total).seconds),
      winrate: games ? Math.round(wins / games * 100) + '%' : '—', streak: String(streak) + (streakOpen ? '+' : ''), flawless: String(flawless),
      lastBrawler: all[0] && all[0].b ? titleCase(all[0].b.name) : '—',
      wins3v3: fmt(p['3vs3Victories']), winsSolo: fmt(p.soloVictories), winsDuo: fmt(p.duoVictories),
      brawlerCount: p.brawlers ? String(p.brawlers.length) : '—',
      fame: fmt(p.fame), fameTier: p.fameTierName ? titleCase(p.fameTierName) : '—', prestige: fmt(p.totalPrestigeLevel != null ? p.totalPrestigeLevel : (p.brawlers ? p.brawlers.reduce(function (a, b) { return a + prestigeOf(b); }, 0) : null)),
      accountYear: data.year > 0 ? String(data.year) : '—',
      accountAge: data.year > 0 ? Math.max(0, new Date().getFullYear() - data.year) + ' ' + W.yrs : '—',
      level: fmt(p.expLevel), club: p.club && p.club.name ? p.club.name : '—',
      nextStep: tr != null ? fmt(stepTo) : '—', toStep: tr != null ? fmt(stepTo - tr) : '—',
      topBrawler: top ? titleCase(top.name) : '—', topBrawlerTrophies: top ? fmt(top.trophies) : '—'
    };
    // 1.5.0: pace from the app's own history (how much Elo a win brings on average) and the goal from the Profile tab
    var avg = data.eloAvg || {}, aw = avg.win > 0 ? avg.win : null, goal = data.goal && data.goal.elo > 0 ? Number(data.goal.elo) : null;
    info.tokens.avgWin = aw ? '+' + Math.round(aw) : '—';
    info.tokens.avgLoss = avg.loss < 0 ? '−' + Math.round(-avg.loss) : '—';
    info.tokens.winsToNext = aw && to != null && elo != null ? String(Math.max(0, Math.ceil((to - elo) / aw))) : '—';
    info.tokens.goalElo = goal ? fmt(goal) : '—';
    info.tokens.toGoal = goal && elo != null ? fmt(Math.max(0, goal - elo)) : '—';
    info.tokens.winsToGoal = goal && aw && elo != null ? String(Math.max(0, Math.ceil((goal - elo) / aw))) : '—';
    info.last = data.last || null;
    var sc = info.last && global.BOI && info.last.match ? global.BOI.matchScore(info.last.match, info.last.rep, elo) : null;
    info.tokens.lastScore = sc ? sc.score + '/10' : '—';
    info.step = tr != null ? { part: (tr - (stepTo - 1000)) / 1000, from: stepTo - 1000, to: stepTo } : null;
    return info;
  }
  function fill(tpl, tokens, extra) {
    return String(tpl == null ? '' : tpl).replace(/\{(\w+)\}/g, function (m, k) {
      if (extra && extra[k] != null) return extra[k];
      return tokens[k] != null ? tokens[k] : m;
    });
  }

  // Demo data: shows how an overlay looks before the key is set.
  function demoData() {
    var now = Date.now(), me = '#2Q0PLY8', items = [], demoElo = {};
    // 8 ranked matches (best of 3), newest first; each string is the rounds in the order played.
    var res = ['ww', 'wlw', 'll', 'ww', 'lwl', 'wlw', 'ww', 'lww'];
    var br = [[16000000, 'SHELLY'], [16000003, 'BROCK'], [16000001, 'COLT'], [16000005, 'SPIKE'], [16000007, 'JESSIE'], [16000004, 'RICO'], [16000008, 'NITA'], [16000006, 'BARLEY']];
    function bt(ms) { return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, '.000Z'); }
    var end = now - 3 * 60000;
    for (var i = 0; i < res.length; i++) {
      var rounds = res[i].split('');
      for (var j = rounds.length - 1; j >= 0; j--) {
        var t = end - (rounds.length - 1 - j) * 150000;
        items.push({ battleTime: bt(t), event: { mode: 'gemGrab' },
          battle: { mode: 'gemGrab', type: 'soloRanked', result: rounds[j] === 'w' ? 'victory' : 'defeat', duration: 140,
            teams: [[{ tag: me, name: 'BrawlStar', brawler: { id: br[i][0], name: br[i][1] } }], [{ tag: '#OPP' + i, brawler: { id: 16000002, name: 'BULL' } }]] } });
      }
      demoElo[String(Math.floor(end / 1000) * 1000)] = [21, 17, -14, 22, -12, 18, 20, 16][i];
      end -= 12 * 60000;
    }
    // and a few trophy games before the ranked ones
    var tr = [['victory', 16000010, 'EL PRIMO'], ['victory', 16000011, 'MORTIS'], ['defeat', 16000000, 'SHELLY'], ['victory', 16000012, 'TARA'], ['victory', 16000003, 'BROCK']];
    for (var q = 0; q < tr.length; q++) {
      items.push({ battleTime: bt(end - q * 4 * 60000), event: { mode: 'brawlBall' },
        battle: { mode: 'brawlBall', type: 'ranked', result: tr[q][0], duration: 120, trophyChange: tr[q][0] === 'victory' ? 8 : -5,
          teams: [[{ tag: me, name: 'BrawlStar', brawler: { id: tr[q][1], name: tr[q][2] } }], [{ tag: '#T' + q }]] } });
    }
    return {
      demo: true, tag: me, year: 2019, now: now, elo: demoElo,
      session: { start: new Date(now - 2 * 3600000).toISOString(), startElo: 5150, startTrophies: 41190 },
      stats: { stream: { games: 14, wins: 10, losses: 4, ranked: 14, rwins: 10, rlosses: 4, flawless: 4, seconds: 4620 },today: { games: 21, wins: 14, losses: 7, ranked: 21, flawless: 6, seconds: 6900 },
        total: { games: 386, wins: 231, losses: 155, ranked: 300, flawless: 97, seconds: 126300 }, since: new Date(now - 9 * 86400000).toISOString() },
      player: { tag: me, name: 'BrawlStar', trophies: 41250, highestTrophies: 42010, expLevel: 212, club: { name: 'Ukraine Stars' },
        icon: { id: 28000000 }, rankedRankName: 'MYTHIC II', rankedElo: 5230, highestAllTimeRankedElo: 5620, highestAllTimeRankedRankName: 'MYTHIC III',
        '3vs3Victories': 18452, soloVictories: 1290, duoVictories: 2311, fame: 12840, fameTierName: 'LUNAR III', totalPrestigeLevel: 7,
        brawlers: br.map(function (b, k) { return { id: b[0], name: b[1], power: 11, rank: 30 + k, trophies: Math.max(120, 3120 - k * 640), highestTrophies: Math.max(260, 3260 - k * 610), prestigeLevel: [3, 2, 1, 1][k] || 0 }; }) },
      log: { items: items },
      eloAvg: { win: 19, loss: -14 }, goal: { elo: 6000 },
      last: { bn: 'SHELLY', match: { k: 'demo', t: now - 60000, r: 'w', rk: true, seq: 'lww', mode: 'gemGrab', map: 'Hard Rock Mine', b: 16000000, d: 21, eb: 5209, st: 2, ss: true,
        m: [{ t: 'M1', n: 'Mate', b: 16000001 }, { t: 'M2', n: 'Mate', b: 16000004 }], f: [{ t: 'F1', n: 'Foe', b: 16000011 }, { t: 'F2', n: 'Foe', b: 16000005 }, { t: 'F3', n: 'Foe', b: 16000002 }] },
        rep: { p: { M1: { e: 5150, r: 'MYTHIC II' }, M2: { e: 5260, r: 'MYTHIC II' }, F1: { e: 5470, r: 'MYTHIC II' }, F2: { e: 5390, r: 'MYTHIC II' }, F3: { e: 5420, r: 'MYTHIC II' } } } }
    };
  }

  // ---------- pieces ----------

  // Colour values: 'rank' / 'rank2' / 'rankSoft' follow the player's rank, anything else is a CSS colour.
  function color(v, info, dflt) {
    var c = (info.rank && info.rank.colors) || COLORS.MYTHIC;
    if (v == null || v === '') v = dflt;
    if (v === 'rank') return c[0];
    if (v === 'rank2') return c[1];
    if (v === 'rankSoft') return mix(c[0], 0.45);
    // no url(): a shared overlay must not load anything from a stranger's server through a "colour"
    return String(v).replace(/[;{}<>"\\]/g, '').replace(/(url|image-set)\s*\(/gi, '');
  }
  function fontOf(id) {
    for (var i = 0; i < FONTS.length; i++) if (FONTS[i].id === id) return FONTS[i];
    return FONTS[0];
  }
  function textStyle(p, info) {
    var f = fontOf(p.font), size = num(p.size, 24), ow = num(p.outline, 0);
    var s = 'font-family:' + f.css + ';font-size:' + size + 'px;line-height:1.15;color:' + color(p.color, info, '#ffffff') + ';';
    var grad = p.color2 && p.gradient;
    if (grad) s += 'background:linear-gradient(180deg,' + color(p.color, info, '#ffffff') + ',' + color(p.color2, info, '#ffffff') + ');-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;';
    s += 'font-weight:' + num(p.weight, f.weight || 400) + ';';
    if (p.spacing) s += 'letter-spacing:' + num(p.spacing, 0) + 'px;';
    if (p.upper) s += 'text-transform:uppercase;';
    if (p.italic) s += 'font-style:italic;';
    if (ow > 0) s += '-webkit-text-stroke:' + ow + 'px ' + color(p.outlineColor, info, '#000') + ';paint-order:stroke fill;';
    // gradient text can't carry text-shadow (it would show through), so it gets a drop-shadow filter instead
    var sh = p.shadow ? '0 ' + Math.max(2, Math.round(size / 10)) + 'px 0 rgba(0,0,0,.85)' : p.glow ? '0 0 ' + Math.round(size / 2.5) + 'px ' + color(p.glowColor, info, 'rank') : '';
    if (sh) s += grad ? 'filter:drop-shadow(' + sh + ');' : 'text-shadow:' + sh + ';';
    return s;
  }
  function justify(a) { return a === 'center' ? 'center' : a === 'right' ? 'flex-end' : 'flex-start'; }

  function rankIcon(i, opts) {
    opts = opts || {};
    if (i == null || i < 0) return '';
    var c = rankColors(i);
    return '<div class="bo-ico' + (opts.dim ? ' dim' : '') + '">' +
      (opts.glow !== false ? '<div class="glow" style="background:radial-gradient(circle,' + c[0] + ' 0%,transparent 70%)"></div>' : '') +
      '<img src="' + rankSrc(i) + '" alt=""></div>';
  }
  function initials(name, id, size) {
    var w = String(name || '').toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean);
    var t = w.length > 1 ? w[0][0] + w[1][0] : (w[0] || '?').slice(0, 2);
    return '<span class="gi" style="font-size:' + Math.round(size * 0.4) + 'px;background:hsl(' + (id * 47 % 360) + ',55%,42%);-webkit-text-stroke:1px #000;paint-order:stroke fill">' + esc(t) + '</span>';
  }

  // ---------- element types ----------
  // Each returns the inner HTML of the element's box (w x h = box size in pixels).

  var TYPES = {};

  TYPES.panel = function (p, info, w, h) {
    var c1 = color(p.color, info, 'rank'), c2 = color(p.color2, info, 'rank2');
    var r = num(p.radius, 24), b = num(p.border, 4), style = p.style || 'game';
    var inner = 'linear-gradient(180deg,' + color(p.fill, info, '#1c2140') + ' 0%,' + color(p.fill2, info, '#0d1024') + ' 100%)';
    if (p.glow !== false && isHex(c1)) inner = 'radial-gradient(120% 90% at 18% 20%,' + alpha(c1, 0.45) + ' 0%,transparent 60%),' + inner;
    var stripes = p.stripes !== false ? '<div class="bo-stripes"></div>' : '';
    if (style === 'game') {
      var shadow = p.shadow !== false ? '0 6px 0 #000,0 0 0 3px #000,0 10px 26px rgba(0,0,0,.45)' : '0 0 0 3px #000';
      return '<div class="bo-panel-frame" style="border-radius:' + r + 'px;background:linear-gradient(140deg,#fff 0%,' + c1 + ' 22%,' + c2 + ' 60%,#000 100%);box-shadow:' + shadow + '">' +
        '<div class="bo-panel-inner" style="left:' + b + 'px;top:' + b + 'px;right:' + b + 'px;bottom:' + b + 'px;border-radius:' + Math.max(0, r - b) + 'px;background:' + inner +
        ';box-shadow:inset 0 2px 0 rgba(255,255,255,.18),inset 0 0 0 2px rgba(0,0,0,.5)">' + stripes + '</div></div>';
    }
    if (style === 'glass') {
      return '<div class="bo-panel-frame" style="border-radius:' + r + 'px;border:' + b + 'px solid ' + (isHex(c1) ? alpha(c1, 0.75) : c1) +
        ';background:rgba(10,14,32,' + num(p.opacity, 0.62) + ');box-shadow:' + (p.shadow !== false ? '0 8px 24px rgba(0,0,0,.4)' : 'none') + ';overflow:hidden">' + stripes + '</div>';
    }
    if (style === 'solid') {
      return '<div class="bo-panel-frame" style="border-radius:' + r + 'px;background:linear-gradient(160deg,' + c1 + ',' + c2 + ');border:' + b + 'px solid #000;box-shadow:' +
        (p.shadow !== false ? '0 5px 0 #000' : 'none') + ';overflow:hidden">' + stripes + '</div>';
    }
    return '<div class="bo-panel-frame" style="border-radius:' + r + 'px;border:' + b + 'px solid ' + c1 + ';box-shadow:' + (p.glow !== false ? '0 0 14px ' + c1 + ',inset 0 0 14px ' + c1 : 'none') + '"></div>';
  };

  TYPES.text = function (p, info) {
    var t = fill(p.text, info.tokens);
    if (!info.ok && /\{\w+\}/.test(p.text || '')) return '';
    return '<div class="bo-text" style="justify-content:' + justify(p.align) + ';' + textStyle(p, info) + '"><span data-fit="' + (p.fit !== false ? 1 : 0) + '">' + textRank(p, info) + esc(t) + '</span></div>';
  };

  TYPES.chip = function (p, info) {
    if (!info.ok) return '';
    var bg = p.bg || 'rgba(255,255,255,.12)';
    if (p.tone === 'change') {
      var v = info.raw[p.changeOf === 'trophies' ? 'trophyChange' : 'eloChange'];
      if (!v && p.hideZero !== false) return '';
      bg = v > 0 ? '#2fcf55' : v < 0 ? '#ff4b4b' : bg;
    }
    return '<div class="bo-chip" style="border-radius:' + num(p.radius, 8) + 'px;background:' + color(bg, info) + ';' + textStyle(p, info) + '"><span>' + textRank(p, info) + esc(fill(p.text, info.tokens)) + '</span></div>';
  };

  TYPES.rankIcon = function (p, info, w, h) {
    var r = info.rank;
    if (!r) return '';
    var i = p.which === 'next' ? r.next : p.which === 'best' ? r.best : r.index;
    if (p.which === 'next' && i == null) return '';
    return rankIcon(i, { dim: p.which === 'next' && p.dim === true, glow: p.glow !== false, size: Math.min(w, h) });
  };

  // The fame tier's own picture (from the game's fan kit).
  TYPES.fame = function (p, info, w, h) {
    if (!info.ok) return '';
    var k = info.fameKey;
    if (!fameSrc(k)) return '';
    return '<div class="bo-ico">' + (p.glow !== false ? '<div class="glow" style="background:radial-gradient(circle,rgba(255,255,255,.5) 0%,transparent 70%)"></div>' : '') +
      '<img src="' + fameSrc(k) + '" alt=""></div>';
  };

  function barParts(p, info) {
    var W = info.words;
    if (p.source === 'goal') {
      var cur = p.goalOf === 'trophies' ? info.raw.trophies : info.raw.elo, goal = num(p.goal, 0), from = num(p.goalFrom, 0);
      var part = goal > from && cur != null ? Math.max(0, Math.min(1, (cur - from) / (goal - from))) : 0;
      var extra = { goal: info.fmt(goal), goalLeft: info.fmt(Math.max(0, goal - (cur || 0))) };
      return { part: part, text: part >= 1 ? (p.doneText || W.goalDone) : fill(p.goalText || '{goalLeft} / {goal}', info.tokens, extra) };
    }
    if (p.source === 'trophies') {
      if (!info.step) return { part: 0, text: '' };
      return { part: info.step.part, text: fill(p.stepText || p.text || '', info.tokens) };
    }
    var r = info.rank;
    if (!r || r.index < 0 || r.elo == null) return { part: 0, text: W.none };
    return { part: r.part, text: r.last ? (p.maxText || W.max) : fill(p.text, info.tokens) };
  }
  // The bar's own colours are color/color2; its text has textColor/textColor2.
  function barText(p) {
    var q = {};
    for (var k in p) q[k] = p[k];
    q.color = p.textColor || '#ffffff'; q.color2 = p.textColor2;
    return q;
  }
  TYPES.bar = function (p, info, w, h) {
    var c1 = color(p.color, info, 'rank'), c2 = color(p.color2, info, 'rank2'), r = num(p.radius, Math.round(h / 2));
    var soft = isHex(c1) ? mix(c1, 0.45) : c1;
    var x = barParts(p, info);
    return '<div class="bo-bar" style="border-radius:' + r + 'px;background:' + color(p.track, info, 'rgba(0,0,0,.55)') + '">' +
      '<div class="bo-fill" style="min-width:' + Math.min(24, h) + 'px;border-radius:' + Math.max(0, r - 3) + 'px;background:linear-gradient(180deg,' + soft + ' 0%,' + c1 + ' 45%,' + c2 + ' 100%)" data-part="' + x.part + '">' +
      (p.sweep !== false ? '<div class="bo-sweep"></div>' : '') + '</div>' +
      (p.showText !== false ? '<div class="bo-bartext" style="' + textStyle(barText(p), info) + '"><span data-fit="1">' + esc(x.text) + '</span></div>' : '') + '</div>';
  };

  // The battle log holds the last 25 rounds: up to 25 normal games, 8 to 12 ranked best of 3.
  var GAMES_MAX = 12;
  // "last 5" / "останні 5" follow the count; {n} in a label is the count too.
  function gamesLabel(t, n) {
    t = String(t);
    if (/\{n\}/.test(t)) return t.replace(/\{n\}/g, n);
    return t.replace(/^(\s*(?:останні|остання|last)\s+)\d+(\s*)$/i, '$1' + n + '$2');
  }
  TYPES.games = function (p, info, w, h) {
    var n = Math.max(1, Math.min(GAMES_MAX, Math.round(num(p.count, 5)))), gap = num(p.gap, 9);
    var label = p.showLabel !== false && p.label ? gamesLabel(p.label, n) : '';
    var labelW = label ? label.length * (num(p.size, 14) * (p.upper ? 0.68 : 0.56) + num(p.spacing, 0)) + gap : 0;
    // tiles fit the element's width at any count (room for the W/L circle that sticks out on the right)
    var room = w - labelW, size = (room - gap * (n - 1)) / (n + 0.25);
    if (size < 16 && n > 1) { gap = Math.max(1, Math.min(gap, room / (n + 0.25) * 0.12)); size = (room - gap * (n - 1)) / (n + 0.25); }
    size = Math.max(4, Math.floor(Math.min(h - 8, size)));
    var list = info.battles.filter(function (b) { return (p.mode === 'all' || (p.mode === 'trophies' ? !b.ranked : b.ranked)) && (p.showLive !== false || !b.live); }).slice(0, n);
    // newest on the left by default (reads like the game's battle log); "oldLeft" puts the newest on the right
    var oldLeft = p.order === 'oldLeft';
    if (oldLeft) list.reverse();
    var fc1 = color(p.fireColor || '#ffb21f', info, '#ffb21f'), fc2 = color(p.fireColor2 || '#ff3d1f', info, '#ff3d1f');
    var html = '<div class="bo-games" style="gap:' + gap + 'px;justify-content:' + justify(p.align) + '">';
    if (label) html += '<span class="lbl" style="' + textStyle(p, info) + '">' + esc(label) + '</span>';
    for (var k = 0; k < n; k++) {
      var g = oldLeft ? list[k - (n - list.length)] : list[k];
      var box = 'width:' + size + 'px;height:' + size + 'px;';
      if (!g) { html += '<span class="bo-g none" style="' + box + '"></span>'; continue; }
      var cls = g.live ? 'live' : g.r, outline = '-webkit-text-stroke:1px #000;paint-order:stroke fill;';
      var letter = g.live ? g.wins + ':' + g.losses : { w: 'W', l: 'L', d: 'D' }[g.r];
      // the score sits centred on top of the tile; a 2-0 win adds a small flame just to its left
      var text = !g.live && g.ranked && p.score && g.rounds > 1 ? g.wins + ':' + g.losses : '';
      var fire = g.flawless && p.fire !== false ? '<span class="gf">' + flame(fc1, fc2) + '</span>' : '';
      var score = text || fire ? '<span class="gs' + (text ? '' : ' only') + '" style="font-size:' + Math.max(8, Math.round(size * num(p.scoreSize, 0.3))) + 'px">' + fire +
        (text ? '<span class="gt">' + text + '</span>' : '') + '</span>' : '';
      var dl = p.delta !== false && !g.live && g.delta ? '<span class="gd ' + (g.delta > 0 ? 'up' : 'down') + '" style="font-size:' + Math.max(8, Math.round(size * num(p.deltaSize, 0.3))) + 'px">' +
        (g.delta > 0 ? '+' : '−') + Math.abs(g.delta) + '</span>' : '';
      html += g.b
        ? '<span class="bo-g ' + cls + '" style="' + box + '"><span class="gb"><img src="' + CDN + 'brawlers/borderless/' + g.b.id + '.png" onerror="this.outerHTML=this.getAttribute(\'data-f\')" data-f="' + esc(initials(g.b.name, g.b.id, size)) + '"></span>' +
          (p.letters !== false ? '<span class="gr" style="font-size:' + Math.round(size * (g.live ? 0.2 : 0.27)) + 'px;' + outline + '">' + letter + '</span>' : '') + score + dl + '</span>'
        : '<span class="bo-g ' + cls + ' solo" style="' + box + 'font-size:' + Math.round(size * (g.live ? 0.32 : 0.45)) + 'px;' + outline + '">' + letter + score + dl + '</span>';
    }
    return html + '</div>';
  };

  // The 2-0 flame: a warm gradient with a black outline and a light core. Sized by the text around it (em).
  var flameN = 0;
  function flame(c1, c2) {
    var id = 'bof' + (++flameN);
    return '<svg class="bo-flame" viewBox="0 0 64 80" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + (c2 || '#ff3d1f') + '"/><stop offset=".55" stop-color="' + c1 + '"/><stop offset="1" stop-color="#fff6b0"/></linearGradient></defs>' +
      '<path d="M32 3C35 17 50 24 54 41c5 20-8 36-22 36S5 66 9 46c2-11 9-16 11-25 5 7 4 13 9 16C33 25 26 15 32 3z" fill="url(#' + id + ')" stroke="#000" stroke-width="6" stroke-linejoin="round" style="paint-order:stroke fill"/>' +
      '<path d="M32 44c5 6 10 10 9 18-1 6-5 9-9 9s-9-3-9-9c0-5 4-8 6-12 1 3 2 4 3 4 1-3 0-6 0-10z" fill="#fff3a8" opacity=".9"/></svg>';
  }

  // A tick for a win, a cross for a loss, a dash for a draw.
  function mark(res) {
    var d = res === 'w' ? 'M4.5 13l5 5L20 6.5' : res === 'l' ? 'M6 6l12 12M18 6L6 18' : 'M5 12h14';
    var line = '<path fill="none" stroke-linecap="round" stroke-linejoin="round" d="' + d + '" ';
    return '<svg class="bo-ci" viewBox="0 0 24 24" aria-hidden="true">' + line + 'stroke="#000" stroke-width="8"/>' + line + 'stroke="#fff" stroke-width="4"/></svg>';
  }
  /* Wins and losses of this session: a green and a red badge. "words" spells them out, "icons" shows a tick and
     a cross, "auto" picks words when there is room. */
  TYPES.record = function (p, info, w, h) {
    if (!info.ok) return '';
    var ranked = p.mode !== 'all';
    var won = Number(info.tokens[ranked ? 'rwins' : 'wins']) || 0, lost = Number(info.tokens[ranked ? 'rlosses' : 'losses']) || 0;
    var size = num(p.size, Math.round(h * 0.6));
    var words = p.style === 'words' || (p.style !== 'icons' && w >= size * 13);
    var en = info.lang === 'en';
    var shade = '-webkit-text-stroke:1.4px #000;paint-order:stroke fill;text-shadow:0 2px 0 rgba(0,0,0,.85);';
    function badge(res, n, label) {
      return '<span class="bo-rec ' + res + '" style="' + shade + '">' + (words ? n + ' ' + label : mark(res) + n) + '</span>';
    }
    return '<div class="bo-recs" style="font-size:' + size + 'px;justify-content:' + justify(p.align || 'center') + '">' +
      badge('w', won, en ? (won === 1 ? 'WIN' : 'WINS') : plural(won, 'ПЕРЕМОГА', 'ПЕРЕМОГИ', 'ПЕРЕМОГ')) +
      badge('l', lost, en ? (lost === 1 ? 'LOSS' : 'LOSSES') : plural(lost, 'ПОРАЗКА', 'ПОРАЗКИ', 'ПОРАЗОК')) + '</div>';
  };

  /* Current streak of wins or losses, in whole matches (a ranked best of 3 counts once), newest first.
     A draw ends it. "N+" when it runs past the oldest match the game's log still shows. */
  function streakOf(info, mode) {
    var list = info.battles.filter(function (b) { return !b.live && (mode === 'all' || (mode === 'trophies' ? !b.ranked : b.ranked)); });
    if (!list.length || (list[0].r !== 'w' && list[0].r !== 'l')) return { n: 0, r: '', open: false };
    var n = 0;
    while (n < list.length && list[n].r === list[0].r) n++;
    return { n: n, r: list[0].r, open: n === list.length && !!info.logFull };
  }
  function plural(n, one, few, many) {
    var a = n % 10, b = n % 100;
    return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
  }
  function streakText(st, p, lang) {
    var nn = st.n + (st.open ? '+' : ''), custom = st.r === 'w' ? p.winText : p.lossText;
    if (custom) return String(custom).replace(/\{n\}/g, nn);
    if (lang === 'en') return nn + (st.r === 'w' ? ' win streak' : ' loss streak');
    var word = st.open ? (st.r === 'w' ? 'перемог' : 'поразок') : st.r === 'w' ? plural(st.n, 'перемога', 'перемоги', 'перемог') : plural(st.n, 'поразка', 'поразки', 'поразок');
    return nn + ' ' + word + ' поспіль';
  }
  TYPES.streak = function (p, info, w, h) {
    if (!info.ok) return '';
    var st = streakOf(info, p.mode || 'ranked');
    if (!st.n || st.n < Math.max(1, num(p.min, 2)) || (st.r === 'l' && p.showLoss === false) || (st.r === 'w' && p.showWin === false)) return '';
    var q = {};
    for (var k in p) q[k] = p[k];
    q.color = st.r === 'w' ? (p.winColor || '#5dff83') : (p.lossColor || '#ff6b6b');
    q.color2 = st.r === 'w' ? p.winColor2 : null;
    return '<div class="bo-fire bo-streak ' + st.r + '" style="justify-content:' + justify(p.align || 'left') + ';--fc:#ffb21f">' +
      '<div class="bo-ln" style="flex:0 1 auto;width:auto;' + textStyle(q, info) + '"><span data-fit="1">' + esc(streakText(st, p, info.lang)) + '</span></div></div>';
  };

  /* 2-0 wins. show "last": shown while the last ranked match was a 2-0 win;
     "count": how many 2-0 wins this session. A small flame stands left of the text. */
  TYPES.fire = function (p, info, w, h) {
    if (!info.ok) return '';
    var last = info.battles.filter(function (b) { return b.ranked && !b.live; })[0];
    var c1 = color(p.color || '#ffb21f', info, '#ffb21f');
    var on = p.show === 'count' ? info.flawless > 0 || p.showZero : !!(last && last.flawless);
    if (!on) return '';
    var text = p.show === 'count' ? fill(p.text == null || p.text === '×{flawless}' ? '2:0 ×{flawless}' : p.text, info.tokens) : fill(p.text || '2:0', info.tokens);
    var ic = p.fireGlow !== false ? '<span class="gf" style="font-size:' + Math.round(num(p.size, 26) * 1.15) + 'px;line-height:1">' + flame(c1, color(p.color2 || '#ff3d1f', info, '#ff3d1f')) + '</span>' : '';
    return '<div class="bo-fire" style="justify-content:' + justify(p.align || 'center') + '">' + ic +
      '<div class="bo-ln" style="flex:0 1 auto;width:auto;' + textStyle(barText(p), info) + '"><span data-fit="1">' + esc(text) + '</span></div></div>';
  };

  /* Profile facts. Each item can be switched on or off (p.items = the keys shown, in order);
     the rest move up to fill the space. style "cards": a grid of cards, "inline": one line split by dots. */
  var STAT_ITEMS = [
    ['trophies', '', 'кубки', 'trophies'], ['bestTrophies', '', 'рекорд кубків', 'best trophies'],
    ['rank', '', 'ранг', 'rank'], ['elo', '', 'ело', 'Elo'], ['bestRank', '', 'макс. ранг', 'best rank'], ['bestElo', '', 'рекорд ело', 'best Elo'],
    ['wins3v3', '', 'перемоги 3x3', '3v3 wins'], ['winsSolo', '', 'перемоги соло', 'solo wins'], ['winsDuo', '', 'перемоги дуо', 'duo wins'],
    ['fame', '', 'слава', 'fame'], ['fameTier', '', 'рівень слави', 'fame tier'], ['prestige', '', 'престиж', 'prestige'],
    ['level', '', 'рівень', 'level'], ['brawlerCount', '', 'бійців', 'brawlers'],
    ['accountYear', '', 'грає з', 'playing since'], ['accountAge', '', 'на акаунті', 'account age'],
    ['club', '', 'клуб', 'club'], ['tag', '', 'тег', 'tag'], ['name', '', 'нік', 'name'],
    ['games', '', 'матчів за сесію', 'matches this session'], ['eloChange', '', 'ело за сесію', 'Elo this session'], ['flawless', '', '2:0 за сесію', '2-0 this session']
  ];
  var STAT_DEFAULT = ['trophies', 'bestTrophies', 'bestRank', 'wins3v3', 'fame', 'accountYear'];
  // Game pictures used in place of an emoji for some facts.
  function statImg(key, info) {
    var r = info.rank || {};
    if (key === 'fame' || key === 'fameTier') return fameSrc(info.fameKey) ? '<img class="bo-ri" src="' + fameSrc(info.fameKey) + '" alt="">' : '';
    if (key === 'prestige') return '<img class="bo-ri" src="/shared/prestige/total.webp" alt="">';
    if (key === 'trophies' || key === 'bestTrophies') return '<img class="bo-ri" src="/shared/icons/trophy.webp" alt="">';
    if (key === 'level') return '<img class="bo-ri" src="/shared/icons/xp.webp" alt="">';
    if (key === 'bestRank') return inlineRank(r.best);
    if (key === 'rank') return inlineRank(r.index);
    return '';
  }
  TYPES.stats = function (p, info, w, h) {
    var keys = Array.isArray(p.items) ? p.items : STAT_DEFAULT; // an empty list means the user switched everything off
    var labels = p.labels || {}, en = info.lang === 'en', shown = [];
    for (var i = 0; i < keys.length; i++) {
      var it = null;
      for (var j = 0; j < STAT_ITEMS.length; j++) if (STAT_ITEMS[j][0] === keys[i]) it = STAT_ITEMS[j];
      if (!it) continue;
      var v = info.tokens[it[0]];
      if ((v == null || v === '—' || v === '') && p.hideEmpty !== false && info.ok) continue;
      var img = p.icons === false ? '' : statImg(it[0], info);
      shown.push({ v: v == null ? '—' : v, ic: img || (p.icons === false || !it[1] ? '' : esc(it[1]) + ' '), label: labels[it[0]] != null ? labels[it[0]] : en ? it[3] : it[2] });
    }
    var n = shown.length;
    if (!n) return '';
    var val = barText(p), lab = {};
    for (var q in val) lab[q] = val[q];
    lab.font = p.labelFont || 'Rubik'; lab.weight = 800; lab.color = p.labelColor || 'rgba(255,255,255,.78)'; lab.gradient = false;
    lab.upper = p.labelUpper !== false; lab.spacing = 0.5; lab.outline = Math.min(num(p.outline, 0), 1); lab.glow = false; lab.shadow = false; lab.italic = false;
    if (p.style === 'inline') {
      lab.size = num(p.size, 18);
      var sep = p.sep == null ? ' · ' : p.sep, parts = [];
      for (var k = 0; k < n; k++) parts.push(shown[k].ic + esc((p.inlineLabels ? shown[k].label + ' ' : '') + shown[k].v));
      return '<div class="bo-text" style="justify-content:' + justify(p.align) + ';' + textStyle(val, info) + '"><span data-fit="1">' + parts.join(esc(sep)) + '</span></div>';
    }
    var gap = num(p.gap, 8), minW = Math.max(40, num(p.minCard, 130));
    var cols = Math.max(1, Math.min(n, Math.round(num(p.cols, 0)) || Math.max(1, Math.floor((w + gap) / (minW + gap)))));
    var rowsN = Math.ceil(n / cols);
    var cw = Math.max(1, (w - gap * (cols - 1)) / cols), ch = Math.max(1, (h - gap * (rowsN - 1)) / rowsN);
    var vs = Math.min(num(p.size, 24), (ch - 8) * 0.56), ls = Math.min(num(p.labelSize, 11), (ch - 8) * 0.3);
    val.size = Math.max(6, vs); lab.size = Math.max(5, ls);
    var card = p.card !== false ? 'background:' + color(p.cardColor, info, 'rgba(0,0,0,.32)') + ';border:2px solid ' + color(p.cardBorder, info, 'rgba(0,0,0,.55)') + ';border-radius:' + num(p.radius, 12) + 'px;' : '';
    var html = '<div class="bo-stats" style="gap:' + gap + 'px;justify-content:' + justify(p.align || 'center') + '">';
    for (var m = 0; m < n; m++) {
      html += '<div class="bo-st" style="' + card + 'width:' + cw + 'px;height:' + ch + 'px;align-items:' + (p.textAlign === 'left' ? 'flex-start' : 'center') + '">' +
        '<div class="bo-ln" style="' + textStyle(val, info) + (p.textAlign === 'left' ? 'justify-content:flex-start;' : '') + '"><span data-fit="1">' + shown[m].ic + esc(shown[m].v) + '</span></div>' +
        (p.showLabels !== false ? '<div class="bo-ln" style="' + textStyle(lab, info) + (p.textAlign === 'left' ? 'justify-content:flex-start;' : '') + '"><span data-fit="1">' + esc(shown[m].label) + '</span></div>' : '') + '</div>';
    }
    return html + '</div>';
  };

  /* Brawlers with their trophies. source "recent": the different brawlers of the last matches (newest first);
     "top": the brawlers with the most trophies. Trophies come from the profile (current and record). */
  TYPES.brawlers = function (p, info, w, h) {
    var n = Math.max(1, Math.min(6, Math.round(num(p.count, 3)))), list = [], seen = {};
    var own = (info.player && info.player.brawlers) || [], byId = {};
    for (var i = 0; i < own.length; i++) if (own[i] && own[i].id) byId[own[i].id] = own[i];
    if (p.source === 'top') {
      list = own.slice().sort(function (a, b) { return num(b.trophies, 0) - num(a.trophies, 0); }).slice(0, n)
        .map(function (b) { return { id: Number(b.id), name: String(b.name || '') }; });
    } else {
      for (var k = 0; k < info.battles.length && list.length < n; k++) {
        var b = info.battles[k].b;
        if (b && !seen[b.id]) { seen[b.id] = 1; list.push(b); }
      }
    }
    // layout: "cols" picture above the text, "tiles" cards side by side with the picture on the left, "rows" a list
    var lay = p.layout === 'rows' || p.layout === 'tiles' ? p.layout : 'cols', rows = lay === 'rows', gap = num(p.gap, 8);
    var cw = Math.max(1, rows ? w : (w - gap * (n - 1)) / n), ch = Math.max(1, rows ? (h - gap * (n - 1)) / n : h);
    var name = barText(p), sub = {};
    for (var q in name) sub[q] = name[q];
    sub.size = Math.max(6, num(p.subSize, num(p.size, 15) * 0.66)); sub.color = p.subColor || 'rgba(255,255,255,.85)'; sub.gradient = false;
    sub.font = p.subFont || 'Rubik'; sub.weight = 800; sub.upper = false; sub.italic = false; sub.outline = Math.min(num(p.outline, 0), 1.2); sub.glow = false;
    var maxOwn = lay !== 'cols' && p.showMax !== false; // the record gets its own line beside the picture
    var nLines = 2 + (maxOwn ? 1 : 0) + (p.showPower ? 1 : 0);
    var textH = num(p.size, 15) * 1.15 + sub.size * 1.15 * (nLines - 1) + 2 * (nLines - 1);
    var ic = lay === 'cols' ? Math.min(cw * 0.6, ch - 14 - textH) : Math.min(ch - 12, cw * 0.4);
    ic = Math.max(10, Math.round(ic));
    var card = p.card !== false ? 'background:' + color(p.cardColor, info, 'rgba(0,0,0,.32)') + ';border:2px solid ' + color(p.cardBorder, info, 'rgba(0,0,0,.55)') + ';border-radius:' + num(p.radius, 12) + 'px;' : 'border:2px solid transparent;';
    var en = info.lang === 'en', maxT = p.maxText || (en ? 'best {max}' : 'рекорд {max}');
    var html = '<div class="bo-brs ' + lay + '" style="gap:' + gap + 'px">';
    for (var j = 0; j < n; j++) {
      var x = list[j], d = x ? byId[x.id] || {} : {};
      html += '<div class="bo-br" style="' + card + (rows ? 'height:' + ch + 'px' : 'width:' + cw + 'px') + '">';
      if (!x) { html += '<div class="bo-br-none">—</div></div>'; continue; }
      var line = function (st, txt) { return '<div class="bo-ln" style="' + textStyle(st, info) + '"><span data-fit="1">' + txt + '</span></div>'; };
      var maxV = esc(fill(maxT, {}, { max: info.fmt(d.highestTrophies) }));
      html += '<div class="bo-br-ic" style="width:' + ic + 'px;height:' + ic + 'px">' + (p.showPrestige !== false ? prestigeBadge(prestigeOf(d), ic * 0.5) : '') + '<img src="' + CDN + 'brawlers/' + (p.style === 'portrait' ? 'portraits' : 'borderless') + '/' + x.id + '.png" onerror="this.outerHTML=this.getAttribute(\'data-f\')" data-f="' + esc(initials(x.name, x.id, ic)) + '"></div>' +
        '<div class="bo-br-tx">' + line(name, esc(titleCase(x.name))) +
        line(sub, '<img class="bo-ri" src="/shared/icons/trophy.webp" alt="">' + esc(info.fmt(d.trophies)) + (p.showMax !== false && !maxOwn ? ' <i style="font-style:normal;opacity:.75">/ ' + esc(info.fmt(d.highestTrophies)) + '</i>' : '')) +
        (maxOwn ? line(sub, '<i style="font-style:normal;opacity:.8">' + maxV + '</i>') : '') +
        (p.showPower && d.power ? line(sub, esc(fill(p.powerText || (en ? 'Power {power}' : 'Сила {power}'), {}, { power: d.power }))) : '') +
        '</div></div>';
    }
    return html + '</div>';
  };

  /* Game icons from the Brawl Stars fan kit (only original art, nothing drawn by the app).
     Older layouts may still name a removed drawn icon: "star" becomes XP, the rest the trophy. */
  var ICON_SRC = { trophy: '/shared/icons/trophy.webp', xp: '/shared/icons/xp.webp' };
  var ICON_NAMES = Object.keys(ICON_SRC);
  TYPES.icon = function (p, info, w, h) {
    var k = ICON_SRC[p.icon] ? p.icon : p.icon === 'star' ? 'xp' : 'trophy';
    var c1 = color(p.color || '#ffe14d', info, '#ffe14d');
    var glow = p.glow !== false ? '<div class="glow" style="background:radial-gradient(circle,' + c1 + ' 0%,transparent 70%)"></div>' : '';
    return '<div class="bo-ico">' + glow + '<img src="' + ICON_SRC[k] + '" alt=""></div>';
  };

  var picInfo = {};
  function picture(src, p, fallback) {
    var frame = p.frame ? 'border:' + num(p.frameWidth, 3) + 'px solid ' + color(p.frame, picInfo) + ';' : '';
    return '<div class="bo-pic" style="border-radius:' + num(p.radius, 0) + 'px;' + frame + (p.shadow ? 'box-shadow:0 4px 0 #000;' : '') + '">' +
      (src ? '<img style="object-fit:' + (p.fit === 'cover' ? 'cover' : 'contain') + '" src="' + esc(src) + '"' + (fallback ? ' onerror="this.outerHTML=this.getAttribute(\'data-f\')" data-f="' + esc(fallback) + '"' : '') + '>' : '') + '</div>';
  }
  TYPES.brawler = function (p, info, w, h) {
    var b = info.battles[0] && info.battles[0].b;
    if (!b) return picture('', p);
    return picture(CDN + 'brawlers/' + (p.style === 'portrait' ? 'portraits' : 'borderless') + '/' + b.id + '.png', p, initials(b.name, b.id, Math.min(w, h)));
  };
  TYPES.avatar = function (p, info) {
    var id = info.player && info.player.icon && info.player.icon.id;
    return picture(id ? CDN + 'profile-icons/regular/' + Number(id) + '.png' : '', p);
  };
  TYPES.image = function (p) {
    var src = String(p.src || '');
    if (!/^(https:\/\/|data:image\/(png|jpeg|gif|webp|svg\+xml);)/.test(src)) src = '';
    return picture(src, p);
  };
  // 1.5.0: the report after a ranked match. In OBS it is hidden and pops up for a few seconds when a match ends;
  // with "always" it stays on screen for 30 minutes after the match. In the workshop it shows the last (or a sample) match.
  function reportHtml(p, info, w, h) {
    var L = info.last, m = L && L.match;
    if (!m || !global.BOI) return '';
    var W = info.words, sc = global.BOI.matchScore(m, L.rep, info.raw.elo), win = m.r === 'w';
    var k = Math.min(w / 460, h / 250), fs = function (n) { return Math.max(8, Math.round(n * k)); };
    var c1 = win ? '#3ddc72' : '#ff5a5a', c2 = win ? '#0d7a34' : '#9a1020';
    var seq = String(m.seq || ''), wins = seq.split('w').length - 1, losses = seq.length - wins;
    var head = (win ? W.win : W.loss) + ' ' + (win ? wins + ':' + losses : wins + ':' + losses);
    var t = function (n, c, extra) { return 'font-family:' + fontOf(p.font).css + ';font-size:' + fs(n) + 'px;color:' + (c || '#fff') + ';-webkit-text-stroke:' + Math.max(1, 1.3 * k).toFixed(1) + 'px #000;paint-order:stroke fill;text-shadow:0 ' + Math.max(1, Math.round(fs(n) * 0.07)) + 'px 0 rgba(0,0,0,.85);line-height:1.1;' + (extra || ''); };
    var dots = '';
    for (var i = 0; i < seq.length; i++) dots += '<span style="display:inline-block;width:' + fs(26) + 'px;height:' + fs(26) + 'px;margin-right:' + fs(6) + 'px;border-radius:' + fs(7) + 'px;border:' + fs(2.5) + 'px solid #000;background:' + (seq[i] === 'w' ? '#3ddc72' : '#ff5a5a') + ';box-shadow:0 ' + fs(2) + 'px 0 #000"></span>';
    var badges = sc.badges.slice(0, 4).map(function (b) {
      return '<span style="display:inline-block;padding:' + fs(3) + 'px ' + fs(8) + 'px;border-radius:' + fs(8) + 'px;border:' + fs(2) + 'px solid #000;background:' + (b === 'star' ? '#ffcf3a' : b === 'stronger' ? '#b07bff' : b === 'comeback' ? '#4fc3ff' : '#2fcf55') + ';' + t(12, '#fff', 'text-shadow:none;white-space:nowrap') + '">' + esc(W['b_' + b] || b) + '</span>';
    }).join('');
    var foe = sc.foes ? rankIndexByElo(Math.round(sc.foes.avg)) : -1;
    var foeHtml = sc.foes ? '<div style="display:flex;align-items:center;gap:' + fs(6) + 'px">' + (foe >= 0 ? '<img src="' + rankSrc(foe) + '" style="width:' + fs(34) + 'px;height:' + fs(34) + 'px;object-fit:contain" alt="">' : '') +
      '<div><div style="' + t(11, 'rgba(255,255,255,.75)', 'text-transform:uppercase;letter-spacing:1px') + '">' + esc(W.foes) + '</div><div style="' + t(17) + '">' + esc(info.fmt(Math.round(sc.foes.avg))) + '</div></div></div>' : '';
    var delta = m.d != null ? '<div style="' + t(26, m.d >= 0 ? '#5dff83' : '#ff6b6b') + '">' + (m.d >= 0 ? '+' : '−') + Math.abs(m.d) + ' <span style="font-size:' + fs(15) + 'px">ELO</span></div>' : '';
    return '<div style="position:absolute;inset:0;border-radius:' + fs(num(p.radius, 22)) + 'px;background:linear-gradient(140deg,#fff 0%,' + c1 + ' 20%,' + c2 + ' 62%,#000 100%);box-shadow:0 ' + fs(5) + 'px 0 #000,0 0 0 ' + fs(3) + 'px #000">' +
      '<div style="position:absolute;inset:' + fs(4) + 'px;border-radius:' + fs(num(p.radius, 22) - 4) + 'px;background:radial-gradient(120% 90% at 15% 15%,' + alpha(c1, 0.35) + ',transparent 60%),linear-gradient(180deg,#1c2140,#0d1024);padding:' + fs(14) + 'px ' + fs(18) + 'px;box-sizing:border-box;display:flex;flex-direction:column;gap:' + fs(8) + 'px;overflow:hidden">' +
      '<div style="display:flex;align-items:flex-start;gap:' + fs(10) + 'px"><div style="flex:1;min-width:0"><div style="' + t(34, c1) + '">' + esc(head) + '</div>' +
      '<div style="' + t(13, 'rgba(255,255,255,.8)', 'margin-top:' + fs(3) + 'px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis') + '">' + esc(titleCase(L.bn || '') + (m.map ? ' · ' + m.map : '')) + '</div></div>' +
      '<div style="flex:none;width:' + fs(74) + 'px;height:' + fs(74) + 'px;border-radius:50%;border:' + fs(3) + 'px solid #000;background:radial-gradient(circle at 35% 30%,#fff3b0,#ffcf3a 45%,#c27000);display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 ' + fs(3) + 'px 0 #000">' +
      '<div style="' + t(34) + '">' + sc.score + '</div><div style="' + t(10, '#fff', 'text-transform:uppercase') + '">' + esc(W.score) + '</div></div></div>' +
      '<div style="flex:none;line-height:0">' + dots + '</div><div style="flex:1;min-height:0;overflow:hidden;display:flex;flex-wrap:wrap;align-content:flex-start;gap:' + fs(6) + 'px">' + badges + '</div>' +
      '<div style="flex:none;display:flex;align-items:flex-end;justify-content:space-between;gap:' + fs(10) + 'px">' + delta + foeHtml + '</div></div></div>';
  }
  TYPES.report = function (p, info, w, h, ctx) {
    if (ctx.edit) {
      var html = reportHtml(p, info, w, h);
      return html || '<div class="bo-rankup ghost"><span>' + esc(info.words.reportHint) + '</span></div>';
    }
    if (p.always && info.last && info.last.match && Date.now() - info.last.match.t < 30 * 60000) return '<div class="bo-report">' + reportHtml(p, info, w, h) + '</div>';
    return '<div class="bo-report" style="display:none"></div>';
  };
  TYPES.rankup = function (p, info, w, h, ctx) {
    if (ctx.edit) return '<div class="bo-rankup ghost" title="' + esc(info.words.rankup) + '"><span>' + esc(info.words.rankup) + '</span></div>';
    return '<div class="bo-rankup" style="display:none"></div>';
  };
  function rankupHtml(p, info, w, h) {
    var size = Math.round(Math.min(w, h) * 0.42);
    var f = { font: p.font || 'Lilita One', size: num(p.size, 30), color: '#ffe14d', outline: 1.4, shadow: true };
    return '<div style="width:' + size + 'px;height:' + size + 'px;position:relative">' + rankIcon(info.rank.index, {}) + '</div>' +
      '<div style="' + textStyle(f, info) + 'margin-top:6px">' + esc(p.title || info.words.newRank) + '</div>' +
      '<div style="' + textStyle({ font: f.font, size: Math.round(f.size * 0.85), color: '#fff', outline: 1.4, shadow: true }, info) + '">' + esc(info.rank.name) + '</div>';
  }
  function playRankup(box, p, info, w, h) {
    box.innerHTML = rankupHtml(p, info, w, h);
    box.style.display = '';
    box.style.background = 'radial-gradient(circle at 50% 40%,' + alpha(info.rank.colors[0], 0.45) + ' 0%,rgba(13,16,36,.96) 65%)';
    box.style.borderRadius = num(p.radius, 22) + 'px';
    box.className = 'bo-rankup'; void box.offsetWidth; box.className = 'bo-rankup play';
    clearTimeout(box._t);
    box._t = setTimeout(function () { box.style.display = 'none'; box.className = 'bo-rankup'; }, 4100);
  }

  // Effects any element can have: shadow, glow, colour tweaks.
  function effect(e, info) {
    var f = [];
    if (e.fx === 'soft') f.push('drop-shadow(0 6px 10px rgba(0,0,0,.55))');
    else if (e.fx === 'hard') f.push('drop-shadow(0 4px 0 #000)');
    else if (e.fx === 'glow') f.push('drop-shadow(0 0 ' + num(e.fxSize, 12) + 'px ' + color(e.fxColor, info, 'rank') + ')');
    if (num(e.bright, 100) !== 100) f.push('brightness(' + num(e.bright, 100) / 100 + ')');
    if (num(e.sat, 100) !== 100) f.push('saturate(' + num(e.sat, 100) / 100 + ')');
    if (num(e.hue, 0)) f.push('hue-rotate(' + num(e.hue, 0) + 'deg)');
    if (num(e.blur, 0)) f.push('blur(' + num(e.blur, 0) + 'px)');
    return f.join(' ');
  }

  // ---------- rendering ----------

  // Shrinks texts that don't fit their box, down to 40% of their size.
  function fitAll(root) {
    var spans = root.querySelectorAll('[data-fit="1"]');
    for (var i = 0; i < spans.length; i++) {
      var s = spans[i], box = s.parentNode, size = parseFloat(box.style.fontSize) || 20, min = Math.max(8, size * 0.4), cur = size;
      s.style.fontSize = '';
      while (s.scrollWidth > box.clientWidth + 1 && cur > min) { cur -= 1; s.style.fontSize = cur + 'px'; }
    }
  }

  /* render(root, layout, data, ctx)
     ctx.edit: studio mode (no animations, placeholders shown).
     Elements are kept between calls, so animations don't restart when only numbers change. */
  function render(root, layout, data, ctx) {
    ctx = ctx || {};
    var st = root._bo;
    if (!st || st.edit !== !!ctx.edit) {
      root.innerHTML = '<div class="bo-stage"></div>';
      st = root._bo = { nodes: {}, html: {}, lastRank: null, edit: !!ctx.edit, first: true };
    }
    var stage = root.firstChild;
    stage.style.width = num(layout.w, 500) + 'px';
    stage.style.height = num(layout.h, 300) + 'px';
    var info = computeInfo(data, layout.lang || 'uk');
    picInfo = info;
    var els = layout.els || [], seen = {}, prev = null;

    for (var i = 0; i < els.length; i++) {
      var e = els[i], p = e.p || {}, node = st.nodes[e.id];
      seen[e.id] = 1;
      if (!node) {
        node = document.createElement('div');
        node.className = 'bo-el';
        node.setAttribute('data-id', e.id);
        node.innerHTML = '<div class="in"><div class="in lp"></div></div>';
        if (!st.edit && e.anim && e.anim !== 'none') {
          node.firstChild.className = 'in bo-a-' + e.anim;
          node.firstChild.style.animationDelay = num(e.delay, 0) + 's';
        }
        st.nodes[e.id] = node;
      }
      if (node.parentNode !== stage || node.previousSibling !== prev) stage.insertBefore(node, prev ? prev.nextSibling : stage.firstChild);
      prev = node;
      var w = num(e.w, 10), h = num(e.h, 10), s = node.style;
      s.left = num(e.x, 0) + 'px'; s.top = num(e.y, 0) + 'px'; s.width = w + 'px'; s.height = h + 'px';
      s.opacity = e.opacity == null ? '' : String(num(e.opacity, 1));
      s.display = e.hidden ? 'none' : '';
      s.transform = (e.rot ? 'rotate(' + num(e.rot, 0) + 'deg) ' : '') + (e.flip ? 'scaleX(-1)' : '');
      s.filter = effect(e, info);
      s.mixBlendMode = e.blend && e.blend !== 'normal' ? e.blend : '';
      var lp = node.firstChild.firstChild;
      var loop = !st.edit && e.loop && e.loop !== 'none' ? 'in lp bo-l-' + e.loop : 'in lp';
      if (lp.className !== loop) lp.className = loop;

      var fn = TYPES[e.type], html = '';
      if (fn) { try { html = fn(p, info, w, h, ctx); } catch (err) { html = ''; if (global.console) console.error(err); } }
      if (st.html[e.id] !== html) {
        var old = st.html[e.id], oldFill = lp.querySelector('.bo-fill'), oldWidth = oldFill ? oldFill.style.width : '';
        lp.innerHTML = html;
        var nf = lp.querySelector('.bo-fill');
        if (nf && oldWidth && !st.edit) { nf.style.width = oldWidth; void nf.offsetWidth; } // slide from the old width
        if (!st.edit && old && html && (e.type === 'text' || e.type === 'chip') && lp.firstChild) lp.firstChild.className += ' bo-flash';
        st.html[e.id] = html;
      }
      var f = lp.querySelector('.bo-fill');
      if (f) {
        var want = num(f.getAttribute('data-part'), 0) * 100 + '%';
        if (f.style.width !== want) {
          if (!st.edit && !f.style.width) { f.style.width = '0%'; void f.offsetWidth; } // first time: grow from empty
          f.style.width = want;
        }
      }
    }
    for (var id in st.nodes) if (!seen[id]) { if (st.nodes[id].parentNode) stage.removeChild(st.nodes[id]); delete st.nodes[id]; delete st.html[id]; }

    // New rank: play the celebration on every "rankup" element.
    if (info.rank && info.rank.index >= 0) {
      if (!st.edit && st.lastRank != null && info.rank.index > st.lastRank) {
        for (var j = 0; j < els.length; j++) {
          if (els[j].type !== 'rankup' || els[j].hidden) continue;
          var n = st.nodes[els[j].id], box = n && n.querySelector('.bo-rankup');
          if (box) playRankup(box, els[j].p || {}, info, num(els[j].w, 100), num(els[j].h, 100));
        }
      }
      st.lastRank = info.rank.index;
    }
    // 1.5.0: a ranked match just ended: show its report for a few seconds.
    // The report waits up to a minute for the other players' ranks, which the app looks up right after the match.
    var last = info.last && info.last.match;
    if (!st.edit && last) {
      var fresh = Date.now() - last.t < 3 * 60000, ready = !!info.last.rep || Date.now() - last.t > 70000;
      if (st.lastReport === undefined) st.lastReport = fresh ? null : last.k; // a match from before the overlay opened isn't news
      if (last.k !== st.lastReport && ready) {
        st.lastReport = last.k;
        if (fresh) for (var r = 0; r < els.length; r++) {
          var re = els[r];
          if (re.type !== 'report' || re.hidden || (re.p || {}).always) continue;
          var rn = st.nodes[re.id], rb = rn && rn.querySelector('.bo-report');
          if (!rb) continue;
          rb.innerHTML = reportHtml(re.p || {}, info, num(re.w, 460), num(re.h, 250));
          rb.style.display = ''; rb.className = 'bo-report'; void rb.offsetWidth; rb.className = 'bo-report play';
          clearTimeout(rb._t);
          (function (box, sec) { box._t = setTimeout(function () { box.style.display = 'none'; box.className = 'bo-report'; }, sec * 1000); })(rb, clampN(num((re.p || {}).sec, 12), 4, 60));
        }
      }
    } else if (!st.edit && st.lastReport === undefined) st.lastReport = null;
    fitAll(stage);
    if (st.first && global.document && document.fonts && document.fonts.ready) {
      st.first = false;
      document.fonts.ready.then(function () { fitAll(stage); });
    }
    return info;
  }

  // Plays the celebration once inside the studio (preview button).
  function previewRankup(root, layout, data, id) {
    var info = computeInfo(data, layout.lang || 'uk'), st = root._bo, n = st && st.nodes[id];
    var e = (layout.els || []).filter(function (x) { return x.id === id; })[0];
    if (!n || !e || !info.rank || info.rank.index < 0) return;
    var lp = n.firstChild.firstChild, keep = lp.innerHTML;
    lp.innerHTML = '<div class="bo-rankup"></div>';
    playRankup(lp.firstChild, e.p || {}, info, num(e.w, 100), num(e.h, 100));
    setTimeout(function () { if (st.html[id] != null) lp.innerHTML = st.html[id] || keep; }, 4150);
  }

  var api = {
    outScale: outScale, outSize: outSize,
    RANKS: RANKS, COLORS: COLORS, GAMES_MAX: GAMES_MAX, streakOf: streakOf, streakText: streakText, gamesLabel: gamesLabel, FAME: FAME, fameKey: fameKey, prestigeOf: prestigeOf, FONTS: FONTS, TOKENS: TOKENS, WORDS: WORDS, CDN: CDN,
    render: render, computeInfo: computeInfo, demoData: demoData, fill: fill, previewRankup: previewRankup,
    rankIndex: rankIndex, rankIndexByElo: rankIndexByElo, rankSrc: rankSrc, titleCase: titleCase, battles: battles, ICON_NAMES: ICON_NAMES, STAT_ITEMS: STAT_ITEMS, STAT_DEFAULT: STAT_DEFAULT, battleTime: battleTime, esc: esc, types: TYPES
  };
  global.BOR = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
