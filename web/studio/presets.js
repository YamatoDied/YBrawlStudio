/* Ready-made overlays (a few, done well) and blocks to mix into any overlay.
   Every preset is a normal layout, so it can be changed freely in the workshop. */
(function () {
  var GROUPS = [
    { key: 'ranked', name: 'Ranked', uk: 'Ранг, ело, смуга до наступного рангу, рекорд і останні матчі', en: 'Rank, Elo, bar to the next rank, best and last matches' },
    { key: 'trophies', name: 'Trophies', uk: 'Трофеї, зміна за сесію, до наступної тисячі і топ бійці з престижем', en: 'Trophies, change this session, to the next thousand and top brawlers with prestige' },
    { key: 'profile', name: 'Mini-Profile', uk: 'Макс. ранг, кубки, престиж, слава, рік акаунту і останні бійці', en: 'Best rank, trophies, prestige, fame, account year and recent brawlers' },
    { key: 'stream', name: 'Stream', uk: 'Перемоги, поразки, матчі й час за сесію', en: 'Wins, losses, matches and time this session' },
    { key: 'report', name: 'Match Report', uk: 'Після кожного рейтингового матчу на кілька секунд: оцінка, значки, ело і суперники', en: 'For a few seconds after every ranked match: score, badges, Elo and opponents' },
    { key: 'mix', name: 'Mix', uk: 'Ранг, слава і топ бійці на одному полотні', en: 'Rank, fame and top brawlers on one canvas' }
  ];

  window.PRESET_GROUPS = function (lang) {
    return GROUPS.map(function (g) { return { key: g.key, name: g.name, desc: lang === 'en' ? g.en : g.uk }; });
  };

  function kit(lang) {
    var uk = lang !== 'en', n = 0;
    function el(type, x, y, w, h, p, extra) {
      var e = { id: 'e' + (++n), type: type, x: x, y: y, w: w, h: h, p: p, anim: 'pop', delay: Math.min(0.5, n * 0.04) };
      for (var k in extra || {}) e[k] = extra[k];
      return e;
    }
    function merge() { var r = {}; for (var i = 0; i < arguments.length; i++) for (var k in arguments[i]) r[k] = arguments[i][k]; return r; }
    function N(ukName, enName) { return { name: uk ? ukName : enName }; }
    // The game's look: chunky letters with a black outline, bright frames.
    var GAME = { font: 'Lilita One', outline: 1.4, shadow: true };
    var SMALL = { font: 'Rubik', weight: 800, size: 14, upper: true, spacing: 1 };
    var SMALL_GAME = merge(SMALL, { outline: 1, shadow: true });
    var GOLD = '#ffcf3a', GOLD2 = '#c25a0a';
    var panel = function (c1, c2, extra) { return merge({ style: 'game', color: c1 || 'rank', color2: c2 || 'rank2', radius: 26, border: 4, stripes: true, glow: true, shadow: true }, extra); };
    var chip = function (o) { return merge({ font: 'Rubik', weight: 800, size: 13, outline: 1.2, radius: 8 }, o); };
    return {
      uk: uk, el: el, merge: merge, N: N, GAME: GAME, SMALL: SMALL, SMALL_GAME: SMALL_GAME, GOLD: GOLD, GOLD2: GOLD2, panel: panel, chip: chip,
      reset: function () { n = 0; },
      toNext: uk ? 'ще {toNext} до {nextRank}' : '{toNext} to {nextRank}',
      toStep: uk ? 'ще {toStep} до {nextStep}' : '{toStep} to {nextStep}',
      best: uk ? 'рекорд {bestElo}' : 'best {bestElo}',
      last5: uk ? 'останні 5' : 'last 5',
      frame: N('Рамка', 'Frame')
    };
  }

  window.PRESETS = function (lang) {
    var K = kit(lang), el = K.el, merge = K.merge, N = K.N, GAME = K.GAME, SMALL = K.SMALL, uk = K.uk;

    function ranked() {
      K.reset();
      return { w: 500, h: 300, els: [
        el('panel', 10, 10, 480, 280, K.panel(), K.frame),
        el('text', 34, 28, 290, 26, merge(SMALL, { text: '{name} · ' + (uk ? 'рейтинг' : 'ranked'), size: 15, color: 'rankSoft' }), N('Нік', 'Name')),
        el('chip', 326, 30, 140, 22, K.chip({ text: '{eloChange} ' + (uk ? 'за сесію' : 'this session'), tone: 'change' }), N('Ело за сесію', 'Elo this session')),
        el('text', 34, 56, 250, 50, merge(GAME, { text: '{rank}', size: 30 }), N('Назва рангу', 'Rank name')),
        el('text', 284, 54, 146, 52, merge(GAME, { text: '{elo}', size: 44, color: '#ffe14d', align: 'right' }), N('Ело', 'Elo')),
        el('text', 432, 70, 36, 34, merge(GAME, { text: 'ELO', size: 18 }), { name: 'ELO' }),
        el('bar', 118, 151, 264, 30, merge(GAME, { text: K.toNext, size: 17, color: 'rank', color2: 'rank2', sweep: true, source: 'rank' }), N('Смуга до рангу', 'Rank bar')),
        el('rankIcon', 34, 118, 96, 96, { which: 'current', glow: true }, N('Мій ранг', 'My rank')),
        el('rankIcon', 370, 118, 96, 96, { which: 'next', glow: true, dim: false }, N('Наступний ранг', 'Next rank')),
        el('games', 28, 232, 292, 42, { count: 5, mode: 'ranked', label: K.last5, showLabel: true, font: 'Rubik', weight: 800, size: 11, upper: true, spacing: 1, color: 'rgba(255,255,255,.7)', gap: 7, score: true }, N('Останні матчі', 'Last matches')),
        el('chip', 328, 238, 138, 34, K.chip({ text: K.best, rankIcon: 'best', riSize: 2, size: 14 }), N('Рекорд', 'Best')),
        el('rankup', 14, 14, 472, 272, { radius: 22 }, merge(N('Новий ранг', 'New rank'), { anim: 'none' }))
      ] };
    }
    function trophies() {
      K.reset();
      return { w: 500, h: 300, els: [
        el('panel', 10, 10, 480, 280, K.panel(K.GOLD, K.GOLD2, { fill: '#2b1d0c', fill2: '#120a03' }), K.frame),
        el('text', 34, 26, 284, 24, merge(SMALL, { text: '{name} · ' + (uk ? 'трофеї' : 'trophies'), size: 15, color: '#ffe7a3' }), N('Нік', 'Name')),
        el('chip', 324, 28, 142, 22, K.chip({ text: '{trophyChange} ' + (uk ? 'за сесію' : 'this session'), tone: 'change', changeOf: 'trophies' }), N('Трофеї за сесію', 'Trophies this session')),
        el('icon', 30, 56, 80, 80, { icon: 'trophy', color: '#ffe14d', color2: '#ff9a1f', glow: true }, merge(N('Кубок', 'Trophy'), { loop: 'bob' })),
        el('text', 122, 54, 344, 58, merge(GAME, { text: '{trophies}', size: 54, color: '#fff6c8', color2: '#ffb21f', gradient: true, outline: 2 }), N('Трофеї', 'Trophies')),
        el('text', 124, 110, 342, 20, merge(K.SMALL_GAME, { text: (uk ? 'трофеїв · рекорд {bestTrophies}' : 'trophies · best {bestTrophies}'), size: 13, color: '#ffe7a3' }), N('Підпис і рекорд', 'Label and best')),
        el('bar', 34, 142, 432, 28, merge(GAME, { source: 'trophies', text: K.toStep, size: 15, color: '#ffd84a', color2: '#ff8a1f', sweep: true }), N('До наступної тисячі', 'To next thousand')),
        el('brawlers', 34, 182, 432, 92, merge(GAME, { source: 'top', count: 3, layout: 'tiles', gap: 8, size: 16, textColor: '#ffffff', outline: 1.2, radius: 12, showMax: true, subSize: 11, showPrestige: true }), N('Топ бійці', 'Top brawlers'))
      ] };
    }
    function profile() {
      K.reset();
      return { w: 500, h: 300, els: [
        el('panel', 10, 10, 480, 280, K.panel(), K.frame),
        el('avatar', 30, 28, 70, 70, { radius: 16, frame: '#000000', frameWidth: 3, fit: 'cover', shadow: true }, N('Аватар', 'Avatar')),
        el('text', 114, 26, 254, 40, merge(GAME, { text: '{name}', size: 32 }), N('Нік', 'Name')),
        el('stats', 114, 68, 254, 24, { style: 'inline', items: ['club', 'tag'], icons: false, font: 'Rubik', weight: 800, size: 14, textColor: 'rankSoft', outline: 1, shadow: true }, N('Клуб і тег', 'Club and tag')),
        el('rankIcon', 392, 18, 80, 80, { which: 'best', glow: true }, merge(N('Макс. ранг', 'Best rank'), { loop: 'bob' })),
        el('text', 370, 98, 124, 20, { text: '{bestRank}', font: 'Lilita One', size: 15, color: 'rankSoft', align: 'center', outline: 1.2, shadow: true }, N('Назва макс. рангу', 'Best rank name')),
        el('stats', 30, 122, 440, 90, merge(GAME, { style: 'cards', items: ['trophies', 'bestTrophies', 'prestige', 'fame', 'wins3v3', 'accountYear'], cols: 3, gap: 8, size: 21, textColor: '#ffffff', outline: 1.2, labelSize: 11, radius: 12 }), N('Профіль', 'Profile facts')),
        el('brawlers', 30, 220, 440, 60, merge(GAME, { source: 'recent', count: 3, layout: 'tiles', gap: 8, size: 16, textColor: '#ffffff', outline: 1.2, radius: 12, showMax: true, subSize: 11, showPrestige: true }), N('Останні бійці', 'Recent brawlers'))
      ] };
    }
    function stream() {
      K.reset();
      var big = function (t, c) { return merge(GAME, { text: t, size: 46, color: c, align: 'center' }); };
      var small = function (t) { return merge(SMALL, { text: t, size: 13, color: 'rgba(255,255,255,.75)', align: 'center' }); };
      return { w: 440, h: 300, els: [
        el('panel', 8, 8, 424, 284, K.panel('#4fc3ff', '#1452c8'), K.frame),
        el('text', 70, 24, 300, 36, merge(GAME, { text: uk ? 'ЦЯ СЕСІЯ' : 'THIS SESSION', size: 28, color: '#ffe14d', align: 'center' }), N('Заголовок', 'Title')),
        el('fire', 352, 20, 70, 42, merge(GAME, { show: 'count', text: '×{flawless}', size: 22, align: 'center' }), N('Вогник 2:0', 'Flawless fire')),
        el('text', 30, 66, 120, 56, big('{wins}', '#2fcf55'), N('Перемоги', 'Wins')),
        el('text', 30, 120, 120, 20, small(uk ? 'перемоги' : 'wins'), N('Підпис перемог', 'Wins label')),
        el('text', 160, 66, 120, 56, big('{losses}', '#ff4b4b'), N('Поразки', 'Losses')),
        el('text', 160, 120, 120, 20, small(uk ? 'поразки' : 'losses'), N('Підпис поразок', 'Losses label')),
        el('text', 290, 66, 120, 56, big('{winrate}', '#ffffff'), N('Відсоток перемог', 'Win %')),
        el('text', 290, 120, 120, 20, small(uk ? 'перемог %' : 'win rate'), N('Підпис відсотка', 'Win % label')),
        el('chip', 30, 154, 186, 30, K.chip({ text: (uk ? '{games} матчів' : '{games} matches'), size: 15, radius: 9, bg: 'rgba(255,255,255,.12)' }), N('Матчі', 'Matches')),
        el('chip', 224, 154, 186, 30, K.chip({ text: uk ? '{timeStream} у матчах' : '{timeStream} in matches', size: 15, radius: 9, bg: 'rgba(255,255,255,.12)' }), N('Час у матчах', 'Time in matches')),
        el('text', 30, 190, 380, 28, { text: (uk ? 'ело {eloChange} · трофеї {trophyChange} · серія {streak}' : 'Elo {eloChange} · trophies {trophyChange} · streak {streak}'), font: 'Rubik', weight: 800, size: 15, color: '#ffffff', align: 'center', outline: 1, shadow: true }, N('Рядок змін', 'Changes line')),
        el('games', 30, 228, 380, 46, { count: 8, mode: 'all', showLabel: false, gap: 8, align: 'center', score: true }, N('Останні матчі', 'Last matches'))
      ] };
    }
    function mix() {
      K.reset();
      return { w: 500, h: 300, els: [
        el('panel', 10, 10, 480, 280, K.panel(), K.frame),
        el('rankIcon', 26, 22, 92, 92, { which: 'current', glow: true }, merge(N('Мій ранг', 'My rank'), { loop: 'bob' })),
        el('text', 128, 26, 200, 22, merge(SMALL, { text: '{name}', size: 14, color: 'rankSoft' }), N('Нік', 'Name')),
        el('text', 128, 46, 210, 38, merge(GAME, { text: '{rank}', size: 28 }), N('Назва рангу', 'Rank name')),
        el('text', 128, 82, 200, 32, merge(GAME, { text: '{elo} ELO', size: 24, color: '#ffe14d' }), N('Ело', 'Elo')),
        el('chip', 340, 28, 126, 26, K.chip({ text: K.best, rankIcon: 'best', size: 14 }), N('Рекорд', 'Best')),
        el('fame', 340, 62, 48, 48, { glow: true }, N('Слава', 'Fame')),
        el('text', 392, 64, 76, 24, merge(GAME, { text: '{fameTier}', size: 16 }), N('Рівень слави', 'Fame tier')),
        el('text', 392, 86, 76, 20, merge(K.SMALL_GAME, { text: '{fame}', size: 13, upper: false, color: 'rankSoft' }), N('Очки слави', 'Fame points')),
        el('bar', 26, 124, 440, 26, merge(GAME, { text: K.toNext, size: 15, color: 'rank', color2: 'rank2', sweep: true, source: 'rank' }), N('Смуга до рангу', 'Rank bar')),
        el('brawlers', 26, 162, 440, 84, merge(GAME, { source: 'top', count: 3, layout: 'tiles', gap: 8, size: 15, textColor: '#ffffff', outline: 1.2, radius: 12, showMax: true, subSize: 11, showPrestige: true }), N('Топ бійці', 'Top brawlers')),
        el('stats', 26, 254, 440, 26, { style: 'inline', items: ['trophies', 'prestige', 'wins3v3'], font: 'Rubik', weight: 800, size: 15, textColor: '#ffffff', outline: 1, shadow: true, align: 'center', sep: '   ·   ' }, N('Кубки й престиж', 'Trophies and prestige')),
        el('rankup', 14, 14, 472, 272, { radius: 22 }, merge(N('Новий ранг', 'New rank'), { anim: 'none' }))
      ] };
    }

    // The ranked banner stood upright, for a narrow spot on the stream. The wide one stays as it is.
    function vertical() {
      K.reset();
      return { w: 300, h: 500, els: [
        el('panel', 10, 10, 280, 480, K.panel(), K.frame),
        el('text', 26, 26, 248, 24, merge(SMALL, { text: '{name} · ' + (uk ? 'рейтинг' : 'ranked'), size: 14, color: 'rankSoft', align: 'center' }), N('Нік', 'Name')),
        el('rankIcon', 30, 58, 128, 128, { which: 'current', glow: true }, N('Мій ранг', 'My rank')),
        el('text', 158, 104, 28, 36, merge(GAME, { text: '›', size: 34, align: 'center', color: 'rankSoft' }), N('Стрілка', 'Arrow')),
        el('rankIcon', 184, 78, 88, 88, { which: 'next', glow: true, dim: false }, N('Наступний ранг', 'Next rank')),
        el('text', 24, 190, 252, 40, merge(GAME, { text: '{rank}', size: 30, align: 'center' }), N('Назва рангу', 'Rank name')),
        el('text', 24, 228, 252, 52, merge(GAME, { text: '{elo} ELO', size: 40, color: '#ffe14d', align: 'center' }), N('Ело', 'Elo')),
        el('chip', 80, 284, 140, 24, K.chip({ text: '{eloChange} ' + (uk ? 'за сесію' : 'this session'), tone: 'change', align: 'center' }), N('Ело за сесію', 'Elo this session')),
        el('bar', 28, 318, 244, 30, merge(GAME, { text: K.toNext, size: 16, color: 'rank', color2: 'rank2', sweep: true, source: 'rank' }), N('Смуга до рангу', 'Rank bar')),
        el('text', 24, 358, 252, 18, merge(SMALL, { text: K.last5, size: 12, color: 'rgba(255,255,255,.7)', align: 'center' }), N('Підпис матчів', 'Matches label')),
        el('games', 26, 384, 248, 48, { count: 5, mode: 'ranked', showLabel: false, gap: 12, align: 'center', score: true, scoreSize: 0.28, deltaSize: 0.28 }, N('Останні матчі', 'Last matches')),
        el('chip', 58, 444, 184, 32, K.chip({ text: K.best, rankIcon: 'best', riSize: 1.9, size: 14 }), N('Рекорд', 'Best')),
        el('rankup', 14, 14, 272, 472, { radius: 22 }, merge(N('Новий ранг', 'New rank'), { anim: 'none' }))
      ] };
    }

    function report() {
      K.reset();
      return { w: 500, h: 290, els: [
        el('report', 20, 20, 460, 250, { sec: 12, radius: 22, font: 'Lilita One' }, merge(N('Звіт після матчу', 'Match report'), { anim: 'none' }))
      ] };
    }

    var L = [
      ['vertical', uk ? 'Той самий Ranked, тільки стоячи' : 'The same Ranked, upright', vertical, uk ? 'Ranked вертикальний' : 'Ranked vertical'],
      ['ranked', uk ? 'Ігровий стиль, як твій банер' : 'Game style, like your banner', ranked],
      ['trophies', uk ? 'Золотий, з топ бійцями й престижем' : 'Golden, with top brawlers and prestige', trophies],
      ['profile', uk ? 'Макс. ранг, кубки, престиж і слава' : 'Best rank, trophies, prestige and fame', profile],
      ['stream', uk ? 'Перемоги, поразки, матчі й час' : 'Wins, losses, matches and time', stream],
      ['mix', uk ? 'Ранг, слава і топ бійці разом' : 'Rank, fame and top brawlers together', mix],
      ['report', uk ? 'Оцінка 1–10 і значки після кожного матчу' : 'A 1-10 score and badges after every match', report]
    ];
    var gname = {};
    GROUPS.forEach(function (g) { gname[g.key] = g.name; });
    var out = L.map(function (x) { return { key: x[0], group: x[0], num: 1, name: gname[x[0]] || x[3], mini: !!x[3], desc: x[1], layout: x[2]() }; });
    out.push({ key: 'blank', group: '', num: 0, name: uk ? 'Порожній' : 'Blank', desc: uk ? 'Чисте полотно, збери все сам' : 'Empty canvas, build everything yourself', layout: { w: 500, h: 300, els: [] } });
    return out;
  };

  /* Blocks: small finished pieces (several elements each) to drop into any overlay and mix.
     Coordinates start at 0,0; the workshop places the block and keeps its pieces together as a group. */
  window.BLOCKS = function (lang) {
    var K = kit(lang), el = K.el, merge = K.merge, N = K.N, GAME = K.GAME, SMALL = K.SMALL, uk = K.uk;
    function B(key, ukName, enName, w, h, make) { K.reset(); return { key: key, name: uk ? ukName : enName, w: w, h: h, els: make() }; }
    return [
      B('rank', 'Ранг і ело', 'Rank and Elo', 310, 100, function () { return [
        el('rankIcon', 0, 0, 100, 100, { which: 'current', glow: true }, merge(N('Мій ранг', 'My rank'), { loop: 'bob' })),
        el('text', 110, 12, 200, 40, merge(GAME, { text: '{rank}', size: 28 }), N('Назва рангу', 'Rank name')),
        el('text', 110, 54, 200, 36, merge(GAME, { text: '{elo} ELO', size: 26, color: '#ffe14d' }), N('Ело', 'Elo'))
      ]; }),
      B('rankbar', 'Смуга до рангу', 'Rank bar', 440, 30, function () { return [
        el('bar', 0, 0, 440, 30, merge(GAME, { text: K.toNext, size: 16, color: 'rank', color2: 'rank2', sweep: true, source: 'rank' }), N('Смуга до рангу', 'Rank bar'))
      ]; }),
      B('best', 'Рекорд з іконкою рангу', 'Best with rank icon', 140, 28, function () { return [
        el('chip', 0, 0, 140, 28, K.chip({ text: K.best, rankIcon: 'best', size: 15 }), N('Рекорд', 'Best'))
      ]; }),
      B('trophies', 'Трофеї', 'Trophies', 320, 84, function () { return [
        el('icon', 0, 0, 80, 80, { icon: 'trophy', color: '#ffe14d', color2: '#ff9a1f', glow: true }, merge(N('Кубок', 'Trophy'), { loop: 'bob' })),
        el('text', 90, 2, 230, 54, merge(GAME, { text: '{trophies}', size: 48, color: '#fff6c8', color2: '#ffb21f', gradient: true, outline: 2 }), N('Трофеї', 'Trophies')),
        el('text', 92, 58, 228, 20, merge(K.SMALL_GAME, { text: (uk ? 'рекорд {bestTrophies}' : 'best {bestTrophies}'), size: 13, color: '#ffe7a3' }), N('Рекорд', 'Best'))
      ]; }),
      B('topbrawlers', 'Топ бійці з престижем', 'Top brawlers with prestige', 440, 84, function () { return [
        el('brawlers', 0, 0, 440, 84, merge(GAME, { source: 'top', count: 3, layout: 'tiles', gap: 8, size: 15, textColor: '#ffffff', outline: 1.2, radius: 12, showMax: true, subSize: 11, showPrestige: true }), N('Топ бійці', 'Top brawlers'))
      ]; }),
      B('recentbrawlers', 'Останні бійці', 'Recent brawlers', 440, 64, function () { return [
        el('brawlers', 0, 0, 440, 64, merge(GAME, { source: 'recent', count: 3, layout: 'tiles', gap: 8, size: 15, textColor: '#ffffff', outline: 1.2, radius: 12, showMax: true, subSize: 11, showPrestige: true }), N('Останні бійці', 'Recent brawlers'))
      ]; }),
      B('fame', 'Слава', 'Fame', 230, 72, function () { return [
        el('fame', 0, 0, 72, 72, { glow: true }, N('Слава', 'Fame')),
        el('text', 80, 6, 150, 34, merge(GAME, { text: '{fameTier}', size: 24 }), N('Рівень слави', 'Fame tier')),
        el('text', 80, 40, 150, 24, merge(K.SMALL_GAME, { text: '{fame}', size: 15, upper: false, color: 'rankSoft' }), N('Очки слави', 'Fame points'))
      ]; }),
      B('facts', 'Факти профілю', 'Profile facts', 440, 90, function () { return [
        el('stats', 0, 0, 440, 90, merge(GAME, { style: 'cards', items: ['trophies', 'bestTrophies', 'prestige', 'fame', 'wins3v3', 'accountYear'], cols: 3, gap: 8, size: 21, textColor: '#ffffff', outline: 1.2, labelSize: 11, radius: 12 }), N('Профіль', 'Profile facts'))
      ]; }),
      B('games', 'Останні матчі', 'Last matches', 360, 56, function () { return [
        el('games', 0, 4, 360, 42, { count: 6, mode: 'ranked', showLabel: false, gap: 8, align: 'left', score: true }, N('Останні матчі', 'Last matches'))
      ]; }),
      B('streak', 'Серія', 'Streak', 300, 40, function () { return [
        el('streak', 0, 0, 300, 40, merge(GAME, { mode: 'ranked', min: 2, winColor: '#5dff83', lossColor: '#ff6b6b', size: 24, outline: 1.4, shadow: true, fire: true }), N('Серія', 'Streak'))
      ]; }),
      B('winloss', 'Перемоги і поразки', 'Wins and losses', 300, 76, function () {
        var big = function (t, c) { return merge(GAME, { text: t, size: 42, color: c, align: 'center' }); };
        var small = function (t) { return merge(SMALL, { text: t, size: 12, color: 'rgba(255,255,255,.75)', align: 'center' }); };
        return [
          el('text', 0, 0, 100, 52, big('{wins}', '#2fcf55'), N('Перемоги', 'Wins')),
          el('text', 0, 54, 100, 20, small(uk ? 'перемоги' : 'wins'), N('Підпис перемог', 'Wins label')),
          el('text', 100, 0, 100, 52, big('{losses}', '#ff4b4b'), N('Поразки', 'Losses')),
          el('text', 100, 54, 100, 20, small(uk ? 'поразки' : 'losses'), N('Підпис поразок', 'Losses label')),
          el('text', 200, 0, 100, 52, big('{winrate}', '#ffffff'), N('Відсоток перемог', 'Win %')),
          el('text', 200, 54, 100, 20, small(uk ? 'перемог %' : 'win rate'), N('Підпис відсотка', 'Win % label'))
        ];
      }),
      B('report', 'Звіт після матчу', 'Match report', 460, 250, function () { return [
        el('report', 0, 0, 460, 250, { sec: 12, radius: 22, font: 'Lilita One' }, merge(N('Звіт після матчу', 'Match report'), { anim: 'none' }))
      ]; }),
      B('frame', 'Рамка', 'Frame', 480, 280, function () { return [el('panel', 0, 0, 480, 280, K.panel(), K.frame)]; })
    ];
  };
})();
