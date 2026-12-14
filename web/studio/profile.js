/* YBrawl Studio 1.5.0: the Profile tab. Ranked history the app has tracked, made readable:
   Elo graph with a ghost of an average session, player DNA, who beats you, match reports,
   calendar, hours, sessions, records, goal and pace, friends, a player card and a Wrapped recap.
   The numbers come from GET /api/profile and web/shared/insights.js (BOI). */
'use strict';

Object.assign(L.uk, {
  nav_prof: 'Профіль', pf_title: 'Профіль', pf_sub: 'Твій рейтинговий шлях: ело, матчі, сильні й слабкі сторони.',
  pf_since: 'Облік з {d}. Гра показує лише 25 останніх боїв, тому все тут збирається, поки програма відкрита.',
  pf_demo: 'Це приклад, щоб було видно, як усе виглядає. Твої цифри з’являться після перших рейтингових матчів з версії 1.5.0.',
  pf_demo_tag: 'ПРИКЛАД', pf_avg_s: 'в середньому', pf_days: 'Ігрових днів', pf_sess_n: 'сесій', pf_demo_on: 'Показати приклад', pf_demo_off: 'Мої дані', pf_card: 'Картка гравця', pf_wrapped: 'Підсумки', pf_peak: 'Пік ело', pf_games: 'Рейтингових матчів',
  pf_wr: 'Перемог', pf_streak: 'Серія', pf_to_next: 'ще {n} до {r}', pf_max: 'Максимальний ранг',
  pf_elo: 'Графік ело', seg_session: 'Сесія', seg_day: 'День', seg_week: 'Тиждень', seg_month: 'Місяць', seg_all: 'Весь час',
  pf_ghost: 'пунктир — твоя середня сесія', pf_ghost_none: 'Середня сесія з’явиться після 3 сесій', pf_no_points: 'Ще замало точок для графіка. Зіграй кілька рейтингових матчів.',
  pf_change: 'Зміна', pf_high: 'Найвище', pf_low: 'Найнижче', pf_matches_n: 'Матчів', pf_vs_ghost: 'Проти середньої',
  pf_session_now: 'Поточна сесія', pf_session_last: 'Остання сесія ({d})', pf_match_n: 'матч {n}',
  pf_dna: 'ДНК гравця', pf_dna_sub: '7 навичок з твоїх рейтингових матчів. 50 — як у середнього гравця, вище — краще.',
  sk_close: 'Закриває 2:0', sk_comeback: 'Камбеки', sk_decider: 'Третій раунд', sk_star: 'Зірка матчу', sk_tilt: 'Холодна голова', sk_stamina: 'Витривалість', sk_pool: 'Пул бійців',
  skd_close: 'Як часто, вигравши 1-й раунд, ти закриваєш матч 2:0', skd_comeback: 'Як часто перемагаєш, програвши 1-й раунд', skd_decider: 'Як граєш вирішальний 3-й раунд',
  skd_star: 'Як часто стаєш зіркою раунду', skd_tilt: 'Як граєш одразу після поразки', skd_stamina: 'Як граєш після 5-го матчу в сесії', skd_pool: 'Скільки бійців реально тягнуть твої матчі',
  sk_few: 'мало даних ({n}/{m})',
  tip_close: 'Над чим попрацювати: ти часто віддаєш 2-й раунд після виграного 1-го. Не розслабляйся після першої перемоги, грай другий раунд так само уважно.',
  tip_comeback: 'Над чим попрацювати: після програного 1-го раунду ти рідко повертаєш матч. Перед 2-м раундом подумай, чи не змінити бійця або план.',
  tip_decider: 'Над чим попрацювати: вирішальні 3-ті раунди частіше програєш. Грай їх спокійніше і на бійцях, яких знаєш найкраще.',
  tip_star: 'Над чим попрацювати: ти рідко стаєш зіркою раунду. Спробуй бійців, де твій внесок у раунд більший.',
  tip_tilt: 'Над чим попрацювати: одразу після поразки ти граєш гірше. Після поразки зроби коротку паузу перед наступним матчем.',
  tip_stamina: 'Над чим попрацювати: після 5-го матчу в сесії результати падають. Спробуй коротші сесії або перерву після п’ятого матчу.',
  tip_pool: 'Над чим попрацювати: майже всі матчі тягне 1–2 бійці. Підготуй ще пару бійців на випадок, коли твоїх заберуть.',
  tip_none: 'Пораду дам, коли набереться хоча б по кілька матчів на кожну навичку.',
  tip_best: 'Найсильніше: {s}.',
  pf_counters: 'Хто тебе б’є', pf_counters_sub: 'Твій відсоток перемог проти бійців у команді суперників і з бійцями у своїй команді (від 3 матчів).',
  pf_foes: 'Проти кого найважче', pf_mates: 'З ким найкраще', pf_none_yet: 'Поки що мало матчів.',
  pf_feed: 'Рейтингові матчі', f_all: 'Усі', f_w: 'Перемоги', f_l: 'Поразки', f_clean: '2:0', f_comeback: 'Камбеки', f_any_b: 'Усі бійці', f_any_m: 'Усі режими',
  pf_more: 'Показати ще', pf_empty_feed: 'Нічого не знайдено.', pf_my_team: 'Моя команда', pf_their_team: 'Суперники', pf_unknown: 'ранг не відомий',
  pf_score_t: 'Оцінка матчу від 1 до 10', pf_no_rep: 'Ранги гравців з’являються для матчів, зіграних з увімкненим пошуком суперників.',
  b_clean: 'Чисто 2:0', b_comeback: 'Камбек', b_star: 'Зірка матчу', b_stronger: 'Побив сильніших', b_decider: 'Виграв 3-й раунд',
  pf_brawlers: 'Бійці в рейтингу', pf_b_games: 'матчів', pf_maps: 'Мапи сьогодні', pf_maps_sub: 'Мапи з поточної ротації гри і твій результат на них.',
  pf_maps_meta: 'Загальну мету гравців тут не показано: сайти з метою не дозволяють брати їхні дані в інші програми. Тут лише твоя особиста статистика.',
  pf_maps_rot: 'Зараз у грі', pf_maps_mine: 'Твої мапи', pf_maps_none: 'Ротація з’явиться після першого оновлення з гри.', pf_best_on: 'найкраще: {b}', pf_not_played: 'ще не грав',
  pf_cal: 'Календар', pf_cal_sub: '120 днів: зелене — ело росло, червоне — падало.', pf_cal_tip: '{d}: {g} матчів, {e} ело',
  pf_hours: 'Коли ти граєш найкраще', pf_hours_sub: 'Відсоток перемог за годиною дня (від 3 матчів).', pf_tilt: 'Після поразок поспіль',
  pf_tilt_k: ['після перемоги', 'після 1 поразки', 'після 2 поразок', 'після 3+ поразок'],
  pf_sessions: 'Сесії', pf_sessions_sub: 'Матчі з перервами менше 40 хв — це одна сесія.', pf_records: 'Рекорди',
  r_winStreak: 'Найдовша серія перемог', r_lossStreak: 'Найдовша серія поразок', r_bestSession: 'Найкраща сесія', r_bestDay: 'Найкращий день', r_busiest: 'Найбільше матчів за день',
  r_peak: 'Пік ело', r_bigWin: 'Найбільше ело за матч', r_flawless: 'Перемог 2:0', r_comebacks: 'Камбеків', r_longest: 'Найдовша сесія',
  pf_goal: 'Ціль і темп', pf_goal_elo: 'Ціль ело', pf_goal_date: 'До дати', pf_goal_save: 'Зберегти ціль', pf_goal_saved: 'Ціль збережено',
  pf_goal_none: 'Постав ціль, і тут буде видно, скільки ще лишилось і чи встигаєш.', pf_goal_done: 'Ціль досягнуто!',
  pf_left: 'Лишилось', pf_wins_straight: 'перемог поспіль', pf_at_pace: 'матчів у твоєму темпі', pf_pace_day: 'ело на день (останні 14 ігрових днів)',
  pf_on_track: 'Встигаєш до {d}', pf_off_track: 'Щоб встигнути до {d}, треба {n} ело на день', pf_eta: 'У такому темпі — приблизно {d}', pf_avg: '+{w} за перемогу, {l} за поразку',
  pf_friends: 'Друзі', pf_friends_sub: 'Додай до 8 тегів друзів. Програма перевіряє їхнє ело раз на 10 хвилин, поки відкрита.',
  pf_add_friend: 'Додати', pf_friend_ph: 'Тег друга, напр. #ABC123', pf_friend_miss: 'не знайдено', pf_friend_wait: 'чекаю даних…', pf_you: 'Ти',
  pf_how: 'Як це працює', pf_scout: 'Дізнаватися ранги суперників', pf_scout_d: 'Після кожного рейтингового матчу програма один раз дивиться профілі 5 інших гравців, щоб показати їхній ранг у звіті. Це кілька запитів твоїм ключем, з обмеженням на годину.',
  pf_how1: 'Дані збираються з версії 1.5.0 і тільки поки програма відкрита: гра віддає лише 25 останніх боїв.',
  pf_how2: 'Ело за матч програма бачить, коли воно змінюється між двома оновленнями. Якщо програма була закрита, ці матчі в графіку будуть, а ело за них — ні.',
  pf_how3: 'Усе зберігається тільки на цьому комп’ютері.',
  pf_card_t: 'Картка гравця', pf_card_save: 'Зберегти як картинку', pf_card_saved: 'Картинку збережено в «Завантаження»',
  c_close: 'ЗАК', c_comeback: 'КАМ', c_decider: 'ВИР', c_star: 'ЗІР', c_tilt: 'ХОЛ', c_stamina: 'ВИТ', c_ovr: 'ЗАГ',
  pf_wr_t: 'Підсумки', w_week: 'Тиждень', w_month: 'Місяць', w_all: 'Весь час', w_empty: 'За цей час ще немає рейтингових матчів.',
  w1: 'Ти зіграв', w1b: 'рейтингових матчів', w2: 'перемог', w3: 'Ело', w4: 'Твій головний боєць', w4b: '{g} матчів, {wr} перемог', w5: 'Найкраща мапа', w6: 'Твоя найкраща година',
  w7: 'Найдовша серія перемог', w7b: 'камбеків: {c}, перемог 2:0: {f}', w8: 'Найсильніша навичка', w9: 'Час у матчах', w_next: 'Далі', w_prev: 'Назад', w_close: 'Закрити',
  pf_refresh: 'Оновити', pf_err: 'Не вдалося завантажити профіль', min_short: 'хв', h_short: 'год', ago_now: 'щойно', ago_min: '{n} хв тому', ago_h: '{n} год тому',
  report_hint: 'Ховається, а коли закінчується рейтинговий матч, на кілька секунд показує звіт: оцінку 1–10, значки, ело і ранг суперників.',
  report_always: 'Показувати весь час (30 хв після матчу)', report_sec: 'Скільки секунд показувати', t_report: 'Звіт після матчу', d_report: 'Оцінка і значки після кожного матчу'
});
Object.assign(L.en, {
  nav_prof: 'Profile', pf_title: 'Profile', pf_sub: 'Your ranked journey: Elo, matches, strengths and weak spots.',
  pf_since: 'Tracking since {d}. The game shows only the last 25 battles, so everything here is collected while the app is open.',
  pf_demo: 'This is a sample so you can see how it looks. Your numbers appear after your first ranked matches from version 1.5.0.',
  pf_demo_tag: 'SAMPLE', pf_avg_s: 'average', pf_days: 'Days played', pf_sess_n: 'sessions', pf_demo_on: 'Show a sample', pf_demo_off: 'My data', pf_card: 'Player card', pf_wrapped: 'Recap', pf_peak: 'Peak Elo', pf_games: 'Ranked matches',
  pf_wr: 'Win rate', pf_streak: 'Streak', pf_to_next: '{n} to {r}', pf_max: 'Max rank',
  pf_elo: 'Elo graph', seg_session: 'Session', seg_day: 'Day', seg_week: 'Week', seg_month: 'Month', seg_all: 'All time',
  pf_ghost: 'dashed line: your average session', pf_ghost_none: 'The average session appears after 3 sessions', pf_no_points: 'Not enough points for a graph yet. Play a few ranked matches.',
  pf_change: 'Change', pf_high: 'High', pf_low: 'Low', pf_matches_n: 'Matches', pf_vs_ghost: 'Vs average',
  pf_session_now: 'Current session', pf_session_last: 'Last session ({d})', pf_match_n: 'match {n}',
  pf_dna: 'Player DNA', pf_dna_sub: '7 skills from your ranked matches. 50 is an average player, higher is better.',
  sk_close: 'Closing 2-0', sk_comeback: 'Comebacks', sk_decider: 'Round 3', sk_star: 'Star player', sk_tilt: 'Cool head', sk_stamina: 'Stamina', sk_pool: 'Brawler pool',
  skd_close: 'How often you close 2-0 after winning round 1', skd_comeback: 'How often you win after losing round 1', skd_decider: 'How you play the deciding round 3',
  skd_star: 'How often you are the star of a round', skd_tilt: 'How you play right after a loss', skd_stamina: 'How you play after match 5 of a session', skd_pool: 'How many brawlers really carry your matches',
  sk_few: 'not enough data ({n}/{m})',
  tip_close: 'To work on: you often drop round 2 after winning round 1. Don’t relax after the first win, play round 2 just as carefully.',
  tip_comeback: 'To work on: after losing round 1 you rarely turn the match around. Before round 2, think about a different brawler or plan.',
  tip_decider: 'To work on: you lose deciding 3rd rounds more often. Play them calmer and on the brawlers you know best.',
  tip_star: 'To work on: you are rarely the star of a round. Try brawlers where your share of the round is bigger.',
  tip_tilt: 'To work on: you play worse right after a loss. Take a short break after a loss before the next match.',
  tip_stamina: 'To work on: results drop after match 5 of a session. Try shorter sessions or a break after the fifth match.',
  tip_pool: 'To work on: 1-2 brawlers carry almost all your matches. Prepare a couple more for when yours get picked.',
  tip_none: 'A tip comes once there are a few matches for each skill.',
  tip_best: 'Strongest: {s}.',
  pf_counters: 'Who beats you', pf_counters_sub: 'Your win rate against brawlers on the other team and with brawlers on your team (3+ matches).',
  pf_foes: 'Hardest to beat', pf_mates: 'Best teammates', pf_none_yet: 'Not enough matches yet.',
  pf_feed: 'Ranked matches', f_all: 'All', f_w: 'Wins', f_l: 'Losses', f_clean: '2-0', f_comeback: 'Comebacks', f_any_b: 'All brawlers', f_any_m: 'All modes',
  pf_more: 'Show more', pf_empty_feed: 'Nothing found.', pf_my_team: 'My team', pf_their_team: 'Opponents', pf_unknown: 'rank unknown',
  pf_score_t: 'Match score from 1 to 10', pf_no_rep: 'Players’ ranks appear for matches played with the opponent lookup on.',
  b_clean: 'Clean 2-0', b_comeback: 'Comeback', b_star: 'Star player', b_stronger: 'Beat stronger', b_decider: 'Won round 3',
  pf_brawlers: 'Brawlers in ranked', pf_b_games: 'matches', pf_maps: 'Maps today', pf_maps_sub: 'Maps from the game’s current rotation and how you do on them.',
  pf_maps_meta: 'The general player meta isn’t shown here: the meta sites don’t allow their data in other apps. This is your own stats only.',
  pf_maps_rot: 'In the game now', pf_maps_mine: 'Your maps', pf_maps_none: 'The rotation appears after the first update from the game.', pf_best_on: 'best: {b}', pf_not_played: 'not played yet',
  pf_cal: 'Calendar', pf_cal_sub: '120 days: green means Elo went up, red means it went down.', pf_cal_tip: '{d}: {g} matches, {e} Elo',
  pf_hours: 'When you play best', pf_hours_sub: 'Win rate by hour of day (3+ matches).', pf_tilt: 'After losses in a row',
  pf_tilt_k: ['after a win', 'after 1 loss', 'after 2 losses', 'after 3+ losses'],
  pf_sessions: 'Sessions', pf_sessions_sub: 'Matches less than 40 min apart make one session.', pf_records: 'Records',
  r_winStreak: 'Longest win streak', r_lossStreak: 'Longest losing streak', r_bestSession: 'Best session', r_bestDay: 'Best day', r_busiest: 'Most matches in a day',
  r_peak: 'Peak Elo', r_bigWin: 'Most Elo from one match', r_flawless: '2-0 wins', r_comebacks: 'Comebacks', r_longest: 'Longest session',
  pf_goal: 'Goal and pace', pf_goal_elo: 'Elo goal', pf_goal_date: 'By date', pf_goal_save: 'Save goal', pf_goal_saved: 'Goal saved',
  pf_goal_none: 'Set a goal to see how much is left and whether you are on time.', pf_goal_done: 'Goal reached!',
  pf_left: 'Left', pf_wins_straight: 'wins in a row', pf_at_pace: 'matches at your pace', pf_pace_day: 'Elo per day (last 14 playing days)',
  pf_on_track: 'On time for {d}', pf_off_track: 'To make it by {d} you need {n} Elo a day', pf_eta: 'At this pace: around {d}', pf_avg: '+{w} per win, {l} per loss',
  pf_friends: 'Friends', pf_friends_sub: 'Add up to 8 friends’ tags. The app checks their Elo every 10 minutes while it is open.',
  pf_add_friend: 'Add', pf_friend_ph: 'Friend’s tag, e.g. #ABC123', pf_friend_miss: 'not found', pf_friend_wait: 'waiting for data…', pf_you: 'You',
  pf_how: 'How it works', pf_scout: 'Look up opponents’ ranks', pf_scout_d: 'After each ranked match the app looks at the profiles of the 5 other players once, to show their rank in the report. That is a few requests with your key, limited per hour.',
  pf_how1: 'Data is collected from version 1.5.0 on and only while the app is open: the game gives only the last 25 battles.',
  pf_how2: 'The app sees a match’s Elo when it changes between two updates. Matches played while the app was closed show up, their Elo doesn’t.',
  pf_how3: 'Everything is stored only on this computer.',
  pf_card_t: 'Player card', pf_card_save: 'Save as picture', pf_card_saved: 'Picture saved to Downloads',
  c_close: 'CLS', c_comeback: 'CMB', c_decider: 'DEC', c_star: 'STR', c_tilt: 'CLM', c_stamina: 'STA', c_ovr: 'OVR',
  pf_wr_t: 'Recap', w_week: 'Week', w_month: 'Month', w_all: 'All time', w_empty: 'No ranked matches in this period yet.',
  w1: 'You played', w1b: 'ranked matches', w2: 'wins', w3: 'Elo', w4: 'Your main brawler', w4b: '{g} matches, {wr} wins', w5: 'Best map', w6: 'Your best hour',
  w7: 'Longest win streak', w7b: 'comebacks: {c}, 2-0 wins: {f}', w8: 'Strongest skill', w9: 'Time in matches', w_next: 'Next', w_prev: 'Back', w_close: 'Close',
  pf_refresh: 'Refresh', pf_err: 'Could not load the profile', min_short: 'm', h_short: 'h', ago_now: 'just now', ago_min: '{n} min ago', ago_h: '{n} h ago',
  report_hint: 'Hidden until a ranked match ends, then shows a report for a few seconds: a 1-10 score, badges, Elo and the opponents’ rank.',
  report_always: 'Show all the time (30 min after the match)', report_sec: 'Seconds to show', t_report: 'Match report', d_report: 'A score and badges after every match'
});

const PS = { data: null, at: 0, demo: false, seg: 'week', f: 'all', fb: '', fm: '', n: 15, open: null, timer: null, busy: false };

const MODES = {
  uk: { brawlBall: 'Бравл-бол', gemGrab: 'Захоплення кристалів', knockout: 'Нокаут', heist: 'Пограбування', hotZone: 'Гаряча зона', bounty: 'Нагорода за голову', wipeout: 'Знищення', soloShowdown: 'Соло-виживання', duoShowdown: 'Дуо-виживання', trioShowdown: 'Тріо-виживання', duels: 'Дуелі', basketBrawl: 'Баскет-бравл', volleyBrawl: 'Волей-бравл', brawlHockey: 'Бравл-хокей' },
  en: { brawlBall: 'Brawl Ball', gemGrab: 'Gem Grab', knockout: 'Knockout', heist: 'Heist', hotZone: 'Hot Zone', bounty: 'Bounty', wipeout: 'Wipeout', soloShowdown: 'Solo Showdown', duoShowdown: 'Duo Showdown', trioShowdown: 'Trio Showdown', duels: 'Duels', basketBrawl: 'Basket Brawl', volleyBrawl: 'Volley Brawl', brawlHockey: 'Brawl Hockey' }
};
function modeName(m) { if (!m) return ''; const x = (MODES[S.lang] || MODES.uk)[m]; return x || String(m).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, c => c.toUpperCase()); }
function loc() { return S.lang === 'en' ? 'en-US' : 'uk-UA'; }
function fmtN(n) { return n == null || !isFinite(n) ? '—' : Math.round(n).toLocaleString(loc()); }
function sgn(n) { return n == null ? '—' : (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(Math.round(n)).toLocaleString(loc()); }
function pctS(x) { return x == null ? '—' : Math.round(x * 100) + '%'; }
function dDate(t, o) { return new Date(t).toLocaleDateString(loc(), o || { day: 'numeric', month: 'short' }); }
function dTime(t) { return new Date(t).toLocaleTimeString(loc(), { hour: '2-digit', minute: '2-digit' }); }
function ago(t, now) { const m = Math.round(((now || Date.now()) - t) / 60000); if (m < 1) return t_('ago_now'); if (m < 60) return t_('ago_min', { n: m }); if (m < 24 * 60) return t_('ago_h', { n: Math.round(m / 60) }); return dDate(t) + ' ' + dTime(t); }
function t_(k, v) { return t(k, v); }
function bName(P, id) { const n = P.names && (P.names[id] || P.names[String(id)]); return n ? BOR.titleCase(n) : '#' + id; }
function bPic(P, id, size) {
  const name = bName(P, id), fb = '<span class=\'pf-ini\' style=\'width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size * 0.38) + 'px;background:hsl(' + (id * 47 % 360) + ',45%,38%)\'>' + esc(name.replace('#', '').slice(0, 2).toUpperCase()) + '</span>';
  return '<img class="pf-bimg" style="width:' + size + 'px;height:' + size + 'px" src="' + BOR.CDN + 'brawlers/borderless/' + Number(id) + '.png" alt="" title="' + esc(name) + '" onerror="this.outerHTML=this.dataset.f" data-f="' + esc(fb) + '">';
}
function rankImg(i, size) { return i >= 0 ? '<img src="' + BOR.rankSrc(i) + '" style="width:' + size + 'px;height:' + size + 'px;object-fit:contain;vertical-align:middle" alt="">' : ''; }
function rankName(i) { if (i < 0) return '—'; const n = BOR.RANKS[i][0]; return n.charAt(0) + n.slice(1).toLowerCase().replace(/ ([ivx]+)$/, (m, r) => ' ' + r.toUpperCase()); }
function seqDots(seq) { return '<span class="pf-seq">' + String(seq || '').split('').map(r => '<i class="' + (r === 'w' ? 'w' : 'l') + '"></i>').join('') + '</span>'; }
function scoreCls(s) { return s >= 8 ? 'hi' : s >= 5 ? 'mid' : 'lo'; }

// ---------- data ----------
async function loadProfile(force) {
  if (PS.busy || (!force && PS.data && Date.now() - PS.at < 20000)) return;
  PS.busy = true;
  try { PS.data = await api('GET', '/api/profile'); PS.at = Date.now(); } catch (e) { if (!PS.data) PS.err = true; }
  PS.busy = false;
}
function hasReal() { return !!(PS.data && BOI.ranked(PS.data).length); }
function prof() {
  if (PS.demo || !hasReal()) { if (!PS.demoData) PS.demoData = BOI.demoProfile(); return PS.demoData; }
  const P = PS.data;
  if (!P.player && S.data && S.data.player) P.player = S.data.player;
  return P;
}
function myElo(P) { const p = P.player || {}; if (p.rankedElo != null) return Number(p.rankedElo); const pl = P.polls || []; return pl.length ? pl[pl.length - 1][1] : null; }

async function renderProfile() {
  const main = $('#main');
  if (!PS.data && !PS.err) {
    main.innerHTML = '<div class="page"><div class="page-inner"><h1>' + t('pf_title') + '</h1><p class="sub">' + t('pf_sub') + '</p><div class="card pf-loading"><span class="spin"></span></div></div></div>';
    await loadProfile(true);
    if (S.view !== 'prof') return;
  }
  drawProfile();
  if (!PS.timer) PS.timer = setInterval(async () => {
    if (S.view !== 'prof' || document.querySelector('.modal-bg') || document.activeElement && document.activeElement.matches('input')) return;
    await loadProfile(true);
    if (S.view === 'prof' && !document.querySelector('.modal-bg')) drawProfile(true);
  }, 30000);
}

function drawProfile(keepScroll) {
  const main = $('#main'), old = $('.page', main), top = old ? old.scrollTop : 0;
  const P = prof(), demo = !!P.demo;
  main.innerHTML = '<div class="page pf"><div class="page-inner">' + headHtml(P, demo) +
    '<div class="pf-grid">' +
    '<div class="card pf-span2" id="pfElo">' + eloHtml(P) + '</div>' +
    '<div class="card" id="pfDna">' + dnaHtml(P) + '</div>' +
    '<div class="card" id="pfLast">' + lastHtml(P) + '</div>' +
    '<div class="card pf-span2" id="pfFeed">' + feedHtml(P) + '</div>' +
    '<div class="card" id="pfCnt">' + countersHtml(P) + '</div>' +
    '<div class="card" id="pfMaps">' + mapsHtml(P) + '</div>' +
    '<div class="card" id="pfBr">' + brawlersHtml(P) + '</div>' +
    '<div class="card" id="pfGoal">' + goalHtml(P) + '</div>' +
    '<div class="card pf-span2" id="pfCal">' + calHtml(P) + '</div>' +
    '<div class="card" id="pfHours">' + hoursHtml(P) + '</div>' +
    '<div class="card" id="pfRec">' + recordsHtml(P) + '</div>' +
    '<div class="card" id="pfSess">' + sessionsHtml(P) + '</div>' +
    '<div class="card" id="pfFr">' + friendsHtml(P) + '</div>' +
    '<div class="card pf-span2" id="pfHow">' + howHtml(P) + '</div>' +
    '</div></div></div>';
  if (keepScroll) $('.page', main).scrollTop = top;
  bindProfile(P);
}

// ---------- header ----------
function headHtml(P, demo) {
  const p = P.player || {}, elo = myElo(P), i = BOR.rankIndex(p.rankedElo != null ? p : { rankedElo: elo });
  const last = i === BOR.RANKS.length - 1, to = i >= 0 && !last ? BOR.RANKS[i + 1][1] : null, from = i >= 0 ? BOR.RANKS[i][1] : 0;
  const part = i < 0 || elo == null ? 0 : last ? 1 : clamp((elo - from) / (to - from), 0, 1);
  const ms = BOI.ranked(P), w = ms.filter(m => m.r === 'w').length, rec = BOI.records(P);
  let streak = 0, sr = ''; for (let k = ms.length - 1; k >= 0; k--) { if (!sr) sr = ms[k].r; if (ms[k].r !== sr) break; streak++; }
  const peak = Math.max(Number(p.highestAllTimeRankedElo) || 0, rec.peak ? rec.peak[1] : 0) || null;
  const icon = p.icon && p.icon.id ? '<img src="' + BOR.CDN + 'profile-icons/regular/' + Number(p.icon.id) + '.png" alt="" onerror="this.remove()">' : '';
  const ini = '<span class="pf-avi">' + esc(String(p.name || '?').trim().slice(0, 1).toUpperCase()) + '</span>';
  const c = BOR.COLORS[(i >= 0 ? BOR.RANKS[i][0] : 'MYTHIC').split(' ')[0]] || BOR.COLORS.MYTHIC;
  return '<div class="phead"><div class="grow"><h1>' + t('pf_title') + '</h1><p class="sub" style="margin-bottom:0">' + t('pf_sub') + '</p></div>' +
    '<button class="btn" id="pfCardBtn">' + IC('card') + t('pf_card') + '</button><button class="btn" id="pfWrapBtn">' + IC('gift') + t('pf_wrapped') + '</button>' +
    (hasReal() ? '<button class="btn ghost" id="pfDemoBtn">' + (demo ? t('pf_demo_off') : t('pf_demo_on')) + '</button>' : '') + '</div>' +
    (demo ? '<div class="pf-note">' + IC('info') + '<span>' + t('pf_demo') + '</span><span class="tag">' + t('pf_demo_tag') + '</span></div>' : '') +
    '<div class="card pf-hero" style="--rc1:' + c[0] + ';--rc2:' + c[1] + '">' +
    '<div class="pf-ava">' + ini + icon + '</div>' +
    '<div class="pf-who"><div class="pf-nm">' + esc(p.name || '—') + '</div><div class="dim mono">' + esc(p.tag || (PS.data && PS.data.tag ? '#' + PS.data.tag : '')) + '</div></div>' +
    '<div class="pf-rank">' + rankImg(i, 76) + '<div><div class="pf-rn">' + esc(rankName(i)) + '</div><div class="pf-elo">' + fmtN(elo) + ' <small>ELO</small></div>' +
    '<div class="pf-bar"><i style="width:' + (part * 100).toFixed(1) + '%"></i></div><div class="hint">' + (last ? t('pf_max') : to != null && elo != null ? t('pf_to_next', { n: fmtN(to - elo), r: rankName(i + 1) }) : '') + '</div></div></div>' +
    '<div class="stats pf-hstats">' +
    '<div class="stat"><b>' + fmtN(peak) + '</b><span>' + t('pf_peak') + '</span></div>' +
    '<div class="stat"><b>' + fmtN(ms.length) + '</b><span>' + t('pf_games') + '</span></div>' +
    '<div class="stat"><b>' + pctS(ms.length ? w / ms.length : null) + '</b><span>' + t('pf_wr') + '</span></div>' +
    '<div class="stat"><b class="' + (sr === 'w' ? 'pos' : sr === 'l' ? 'neg' : '') + '">' + (streak ? (sr === 'w' ? 'W' : 'L') + streak : '—') + '</b><span>' + t('pf_streak') + '</span></div></div></div>' +
    (!demo && P.since ? '<p class="hint pf-since">' + t('pf_since', { d: dDate(P.since, { day: 'numeric', month: 'long', year: 'numeric' }) }) + '</p>' : '');
}

// ---------- Elo graph ----------
function segFrom(seg, now) {
  const D = BOI.DAY;
  if (seg === 'day') return BOI.dayStart(now);
  if (seg === 'week') return now - 7 * D;
  if (seg === 'month') return now - 30 * D;
  return 0;
}
function eloHtml(P) {
  const segs = ['session', 'day', 'week', 'month', 'all'];
  const head = '<div class="pf-ch"><h2><span class="hi">' + IC('chart') + '</span>' + t('pf_elo') + '</h2><div class="seg" id="pfSeg">' + segs.map(s => '<button data-seg="' + s + '" class="' + (PS.seg === s ? 'on' : '') + '">' + t('seg_' + s) + '</button>').join('') + '</div></div>';
  return head + '<div id="pfChart">' + (PS.seg === 'session' ? sessionChart(P) : timeChart(P)) + '</div>';
}
const CW_ = 900, CH_ = 250, PADL = 48, PADR = 70, PADT = 14, PADB = 26;
function axisY(lo, hi) {
  const span = Math.max(20, hi - lo), pad = span * 0.12; lo -= pad; hi += pad;
  return { lo, hi, y: v => PADT + (1 - (v - lo) / (hi - lo)) * (CH_ - PADT - PADB) };
}
function rankLines(ax) {
  let out = '';
  BOR.RANKS.forEach((r, i) => {
    if (r[1] <= ax.lo || r[1] >= ax.hi) return;
    const y = ax.y(r[1]).toFixed(1), c = BOR.COLORS[r[0].split(' ')[0]] || ['#888'];
    out += '<line x1="' + PADL + '" x2="' + (CW_ - PADR) + '" y1="' + y + '" y2="' + y + '" stroke="' + c[0] + '" stroke-opacity=".45" stroke-dasharray="2 4"/>' +
      '<image href="' + BOR.rankSrc(i) + '" x="' + (CW_ - PADR + 6) + '" y="' + (y - 13) + '" width="26" height="26"/>' +
      '<text x="' + (CW_ - PADR + 34) + '" y="' + (+y + 4) + '" class="pf-ax" fill="' + c[0] + '">' + r[1] + '</text>';
  });
  return out;
}
function gridY(ax) {
  const step = [10, 20, 25, 50, 100, 200, 250, 500, 1000].find(s => (ax.hi - ax.lo) / s <= 5) || 2000;
  let out = '';
  for (let v = Math.ceil(ax.lo / step) * step; v <= ax.hi; v += step) {
    const y = ax.y(v).toFixed(1);
    out += '<line x1="' + PADL + '" x2="' + (CW_ - PADR) + '" y1="' + y + '" y2="' + y + '" class="pf-grid"/><text x="' + (PADL - 6) + '" y="' + (+y + 4) + '" text-anchor="end" class="pf-ax">' + v + '</text>';
  }
  return out;
}
function statsRow(items) { return '<div class="pf-srow">' + items.map(([k, v, cls]) => '<div><span>' + k + '</span><b class="' + (cls || '') + '">' + v + '</b></div>').join('') + '</div>'; }
function timeChart(P) {
  // One step per Elo update, evenly spaced: hours with no games take no room, so a week of evenings reads as one line.
  const now = P.now || Date.now(), from = segFrom(PS.seg, now), all = BOI.eloSeries(P, 0);
  const pts = all.filter(p => p[0] >= from), before = all.filter(p => p[0] < from).pop();
  if (before) pts.unshift([from, before[1]]);
  if (pts.length < 2) return '<div class="pf-empty">' + t('pf_no_points') + '</div>';
  const vals = pts.map(p => p[1]), ax = axisY(Math.min(...vals), Math.max(...vals));
  const n = pts.length, x = i => PADL + i / Math.max(1, n - 1) * (CW_ - PADL - PADR);
  let d = '';
  pts.forEach((p, i) => { d += (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + ax.y(p[1]).toFixed(1); });
  const area = d + 'L' + x(n - 1).toFixed(1) + ' ' + (CH_ - PADB) + 'L' + x(0).toFixed(1) + ' ' + (CH_ - PADB) + 'Z';
  // a label and a faint line where a new day starts (at most 7 labels)
  const short = PS.seg === 'day', marks = [];
  pts.forEach((p, i) => { const k = short ? new Date(p[0]).getHours() : BOI.dayKey(p[0]); if (!i || k !== (short ? new Date(pts[i - 1][0]).getHours() : BOI.dayKey(pts[i - 1][0]))) marks.push(i); });
  const every = Math.ceil(marks.length / 7);
  let labels = '', lastX = -999;
  marks.forEach((i, j) => {
    if (j % every || x(i) - lastX < 70) return;
    lastX = x(i);
    const X = x(i).toFixed(1), tx = short ? dTime(pts[i][0]).replace(/:\d\d$/, ':00') : dDate(pts[i][0]);
    labels += (i ? '<line x1="' + X + '" x2="' + X + '" y1="' + PADT + '" y2="' + (CH_ - PADB) + '" class="pf-grid"/>' : '') +
      '<text x="' + X + '" y="' + (CH_ - 6) + '" text-anchor="' + (i === 0 ? 'start' : 'middle') + '" class="pf-ax">' + esc(tx) + '</text>';
  });
  const seriesT = pts.map((p, i) => [i, p[1]]);
  const ups = BOI.rankUps(seriesT, BOR.RANKS).map(u => '<g><circle cx="' + x(u.t).toFixed(1) + '" cy="' + ax.y(u.elo).toFixed(1) + '" r="13" fill="#0d1024" stroke="var(--acc)" stroke-width="2"/><image href="' + BOR.rankSrc(u.rank) + '" x="' + (x(u.t) - 10).toFixed(1) + '" y="' + (ax.y(u.elo) - 10).toFixed(1) + '" width="20" height="20"/></g>').join('');
  const dots = n <= 60 ? pts.map((p, i) => i ? '<circle cx="' + x(i).toFixed(1) + '" cy="' + ax.y(p[1]).toFixed(1) + '" r="3" fill="' + (p[1] >= pts[i - 1][1] ? 'var(--green)' : 'var(--red)') + '"/>' : '').join('') : '';
  const ch = vals[n - 1] - vals[0], games = BOI.ranked(P).filter(m => m.t >= from).length;
  PS.chartPts = pts.map((p, i) => ({ x: x(i), y: ax.y(p[1]), label: dDate(p[0]) + ' ' + dTime(p[0]) + ' · ' + fmtN(p[1]) + ' ELO' + (i ? ' (' + sgn(p[1] - pts[i - 1][1]) + ')' : '') }));
  return '<svg class="pf-svg" viewBox="0 0 ' + CW_ + ' ' + CH_ + '" preserveAspectRatio="none"><defs><linearGradient id="pfA" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".28"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>' +
    gridY(ax) + rankLines(ax) + labels + '<path d="' + area + '" fill="url(#pfA)"/><path d="' + d + '" fill="none" stroke="var(--acc)" stroke-width="2.4" stroke-linejoin="round"/>' + dots + ups +
    '<g id="pfHover" style="display:none"><line y1="' + PADT + '" y2="' + (CH_ - PADB) + '" stroke="rgba(255,255,255,.3)"/><circle r="5" fill="var(--acc)" stroke="#000" stroke-width="2"/></g></svg><div class="pf-tip" id="pfTip"></div>' +
    statsRow([[t('pf_change'), sgn(ch), ch > 0 ? 'pos' : ch < 0 ? 'neg' : ''], [t('pf_high'), fmtN(Math.max(...vals))], [t('pf_low'), fmtN(Math.min(...vals))], [t('pf_matches_n'), fmtN(games)]]);
}
function sessionChart(P) {
  const cur = BOI.currentSession(P), ss = BOI.sessions(P), s = cur || ss[ss.length - 1];
  if (!s) return '<div class="pf-empty">' + t('pf_no_points') + '</div>';
  const g = BOI.ghost(P), start = s.startElo != null ? s.startElo : myElo(P) != null ? myElo(P) - s.delta : 0;
  const mine = [start]; let run = start;
  s.list.forEach(m => { if (m.d != null) run += Number(m.d); mine.push(run); });
  const len = Math.max(mine.length - 1, g ? Math.min(15, Math.max(mine.length + 2, 8)) : 1);
  const ghost = g ? g.pts.slice(0, len + 1).map(v => start + v) : null;
  const vals = mine.concat(ghost || []), ax = axisY(Math.min(...vals), Math.max(...vals));
  const x = i => PADL + i / Math.max(1, len) * (CW_ - PADL - PADR);
  const line = arr => arr.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + ax.y(v).toFixed(1)).join('');
  let labels = '';
  for (let i = 0; i <= len; i++) if (len <= 15 || i % 2 === 0) labels += '<text x="' + x(i).toFixed(1) + '" y="' + (CH_ - 6) + '" text-anchor="middle" class="pf-ax">' + i + '</text>';
  const dots = s.list.map((m, i) => '<circle cx="' + x(i + 1).toFixed(1) + '" cy="' + ax.y(mine[i + 1]).toFixed(1) + '" r="4.5" fill="' + (m.r === 'w' ? 'var(--green)' : 'var(--red)') + '" stroke="#000" stroke-width="1.5"/>').join('');
  const vsG = ghost && ghost[mine.length - 1] != null ? mine[mine.length - 1] - ghost[mine.length - 1] : null;
  PS.chartPts = mine.map((v, i) => ({ x: x(i), y: ax.y(v), label: (i ? t('pf_match_n', { n: i }) + ' · ' : '') + fmtN(v) + ' ELO' + (ghost && ghost[i] != null ? ' · ' + t('pf_vs_ghost').toLowerCase() + ' ' + sgn(v - ghost[i]) : '') }));
  return '<div class="hint pf-ghostnote">' + (cur ? t('pf_session_now') : t('pf_session_last', { d: dDate(s.start) + ' ' + dTime(s.start) })) + ' · ' + (g ? t('pf_ghost') : t('pf_ghost_none')) + '</div>' +
    '<svg class="pf-svg" viewBox="0 0 ' + CW_ + ' ' + CH_ + '" preserveAspectRatio="none">' + gridY(ax) + rankLines(ax) +
    (ghost ? '<path d="' + line(ghost) + '" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-dasharray="6 6"/>' : '') +
    '<path d="' + line(mine) + '" fill="none" stroke="var(--acc)" stroke-width="2.6" stroke-linejoin="round"/>' + dots + labels +
    '<g id="pfHover" style="display:none"><line y1="' + PADT + '" y2="' + (CH_ - PADB) + '" stroke="rgba(255,255,255,.3)"/><circle r="5" fill="var(--acc)" stroke="#000" stroke-width="2"/></g></svg><div class="pf-tip" id="pfTip"></div>' +
    statsRow([[t('pf_change'), sgn(s.delta), s.delta > 0 ? 'pos' : s.delta < 0 ? 'neg' : ''], [t('pf_matches_n'), s.w + '–' + s.l], [t('pf_high'), fmtN(Math.max(...mine))], [t('pf_vs_ghost'), vsG == null ? '—' : sgn(vsG), vsG > 0 ? 'pos' : vsG < 0 ? 'neg' : '']]);
}

// ---------- DNA ----------
function dnaHtml(P) {
  const d = BOI.dna(P), keys = d.order, n = keys.length, cx = 170, cy = 150, R = 105;
  const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  let rings = '';
  [0.25, 0.5, 0.75, 1].forEach(r => { rings += '<polygon points="' + keys.map((k, i) => pt(i, r).join(',')).join(' ') + '" class="' + (r === 0.5 ? 'pf-ring mid' : 'pf-ring') + '"/>'; });
  const spokes = keys.map((k, i) => '<line x1="' + cx + '" y1="' + cy + '" x2="' + pt(i, 1)[0] + '" y2="' + pt(i, 1)[1] + '" class="pf-ring"/>').join('');
  const poly = keys.map((k, i) => pt(i, (d.skills[k].v == null ? 0 : d.skills[k].v) / 100).join(',')).join(' ');
  const labels = keys.map((k, i) => {
    const [x, y] = pt(i, 1.22), s = d.skills[k], anchor = Math.abs(x - cx) < 10 ? 'middle' : x > cx ? 'start' : 'end';
    return '<g class="pf-dl' + (s.v == null ? ' off' : '') + '"><title>' + esc(t('skd_' + k)) + (s.v == null ? ' · ' + esc(t('sk_few', { n: s.n, m: s.min })) : '') + '</title><text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + anchor + '">' + esc(t('sk_' + k)) + '</text>' +
      '<text x="' + x.toFixed(1) + '" y="' + (y + 17).toFixed(1) + '" text-anchor="' + anchor + '" class="v">' + (s.v == null ? '—' : s.v) + '</text></g>';
  }).join('');
  const tip = d.weakest ? t('tip_' + d.weakest) : t('tip_none');
  return '<h2><span class=\"hi\">' + IC('radar') + '</span>' + t('pf_dna') + '</h2><p class="hint" style="margin:-6px 0 6px">' + t('pf_dna_sub') + '</p>' +
    '<svg class="pf-radar" viewBox="-40 0 420 310">' + rings + spokes + '<polygon points="' + poly + '" class="pf-poly"/>' + labels + '</svg>' +
    '<div class="pf-tipbox">' + IC('target') + '<div>' + esc(tip) + (d.strongest && d.strongest !== d.weakest ? '<div class="hint" style="margin-top:4px">' + esc(t('tip_best', { s: t('sk_' + d.strongest) })) + '</div>' : '') + '</div></div>';
}

// ---------- the latest match ----------
function badgesHtml(sc) { return sc.badges.map(b => '<span class="pf-badge b-' + b + '">' + t('b_' + b) + '</span>').join(''); }
function lastHtml(P) {
  const ms = BOI.ranked(P), m = ms[ms.length - 1];
  if (!m) return '<h2><span class=\"hi\">' + IC('report') + '</span>' + t('t_report') + '</h2><div class="pf-empty">' + t('pf_none_yet') + '</div>';
  const rep = P.reports && P.reports[m.k], sc = BOI.matchScore(m, rep, myElo(P));
  return '<h2><span class=\"hi\">' + IC('report') + '</span>' + t('t_report') + '<span class="grow"></span><span class="hint">' + ago(m.t, P.now) + '</span></h2>' +
    '<div class="pf-last ' + (m.r === 'w' ? 'win' : 'loss') + '"><div class="pf-score ' + scoreCls(sc.score) + '" title="' + t('pf_score_t') + '"><b>' + sc.score + '</b><span>/10</span></div>' +
    '<div class="grow"><div class="pf-res">' + (m.r === 'w' ? BOR.WORDS[S.lang].win : BOR.WORDS[S.lang].loss) + ' ' + seqDots(m.seq) + '</div>' +
    '<div class="muted">' + bPic(P, m.b, 22) + ' ' + esc(bName(P, m.b)) + ' · ' + esc(modeName(m.mode)) + (m.map ? ' · ' + esc(m.map) : '') + '</div>' +
    '<div class="pf-badges">' + badgesHtml(sc) + '</div></div><div class="pf-delta ' + (m.d > 0 ? 'pos' : m.d < 0 ? 'neg' : '') + '">' + (m.d != null ? sgn(m.d) : '') + '</div></div>' +
    teamsHtml(P, m, rep);
}
function teamsHtml(P, m, rep) {
  const row = p => {
    const x = rep && rep.p && rep.p[p.t], i = x ? BOR.rankIndex({ rankedRankName: x.r, rankedElo: x.e }) : -1;
    return '<div class="pf-pl">' + (p.b ? bPic(P, p.b, 26) : '') + '<span class="grow ell">' + esc(p.n || p.t) + '</span>' + (x && x.e != null ? rankImg(i, 22) + '<b>' + fmtN(x.e) + '</b>' : '<span class="dim">' + (rep ? t('pf_unknown') : '') + '</span>') + '</div>';
  };
  let sm = BOI.sideElo(m.m, rep); const sf = BOI.sideElo(m.f, rep);
  if (sm && m.eb != null) sm = { avg: (sm.avg * sm.n + Number(m.eb)) / (sm.n + 1), n: sm.n + 1 };
  return '<div class="pf-teams"><div><div class="pf-th">' + t('pf_my_team') + (sm ? ' · ' + t('pf_avg_s') + ' ' + fmtN(sm.avg) : '') + '</div>' +
    '<div class="pf-pl me">' + (m.b ? bPic(P, m.b, 26) : '') + '<span class="grow ell">' + esc((P.player && P.player.name) || t('pf_you')) + '</span>' + (m.eb != null ? '<b>' + fmtN(m.eb) + '</b>' : '') + '</div>' +
    (m.m || []).map(row).join('') + '</div><div><div class="pf-th">' + t('pf_their_team') + (sf ? ' · ' + t('pf_avg_s') + ' ' + fmtN(sf.avg) : '') + '</div>' + (m.f || []).map(row).join('') + '</div></div>' +
    (!rep ? '<p class="hint" style="margin:8px 0 0">' + t('pf_no_rep') + '</p>' : '');
}

// ---------- match feed ----------
function feedList(P) {
  let ms = BOI.ranked(P).slice().reverse();
  if (PS.f === 'w') ms = ms.filter(m => m.r === 'w');
  if (PS.f === 'l') ms = ms.filter(m => m.r === 'l');
  if (PS.f === 'clean') ms = ms.filter(m => m.seq === 'ww');
  if (PS.f === 'comeback') ms = ms.filter(m => m.seq === 'lww');
  if (PS.fb) ms = ms.filter(m => String(m.b) === PS.fb);
  if (PS.fm) ms = ms.filter(m => m.mode === PS.fm);
  return ms;
}
function feedHtml(P) {
  const all = BOI.ranked(P), ms = feedList(P), brs = BOI.groupBy(P, 'b'), modes = BOI.groupBy(P, 'mode');
  const head = '<div class="pf-ch"><h2><span class="hi">' + IC('games') + '</span>' + t('pf_feed') + '</h2><div class="row">' +
    '<div class="seg" id="pfF">' + ['all', 'w', 'l', 'clean', 'comeback'].map(f => '<button data-f="' + f + '" class="' + (PS.f === f ? 'on' : '') + '">' + t('f_' + f) + '</button>').join('') + '</div>' +
    '<select class="input pf-sel" id="pfFb"><option value="">' + t('f_any_b') + '</option>' + brs.map(b => '<option value="' + b.k + '"' + (String(b.k) === PS.fb ? ' selected' : '') + '>' + esc(bName(P, b.k)) + ' (' + b.g + ')</option>').join('') + '</select>' +
    '<select class="input pf-sel" id="pfFm"><option value="">' + t('f_any_m') + '</option>' + modes.map(b => '<option value="' + esc(b.k) + '"' + (b.k === PS.fm ? ' selected' : '') + '>' + esc(modeName(b.k)) + ' (' + b.g + ')</option>').join('') + '</select></div></div>';
  if (!all.length) return head + '<div class="pf-empty">' + t('pf_none_yet') + '</div>';
  const rows = ms.slice(0, PS.n).map(m => {
    const rep = P.reports && P.reports[m.k], sc = BOI.matchScore(m, rep, myElo(P)), open = PS.open === m.k;
    return '<div class="pf-m ' + (m.r === 'w' ? 'win' : 'loss') + (open ? ' open' : '') + '" data-k="' + esc(m.k) + '"><div class="pf-mrow">' +
      bPic(P, m.b, 34) + '<div class="pf-mi"><b>' + esc(modeName(m.mode)) + '</b><span class="dim ell">' + esc(m.map || '') + '</span></div>' + seqDots(m.seq) +
      '<div class="pf-badges grow">' + badgesHtml(sc) + '</div><span class="pf-sc ' + scoreCls(sc.score) + '" title="' + t('pf_score_t') + '">' + sc.score + '</span>' +
      '<span class="pf-d ' + (m.d > 0 ? 'pos' : m.d < 0 ? 'neg' : '') + '">' + (m.d != null ? sgn(m.d) : '·') + '</span><span class="pf-when dim">' + ago(m.t, P.now) + '</span></div>' +
      (open ? '<div class="pf-mx">' + teamsHtml(P, m, rep) + '</div>' : '') + '</div>';
  }).join('');
  return head + (ms.length ? '<div class="pf-feed">' + rows + '</div>' : '<div class="pf-empty">' + t('pf_empty_feed') + '</div>') +
    (ms.length > PS.n ? '<div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="pfMore">' + t('pf_more') + ' (' + (ms.length - PS.n) + ')</button></div>' : '');
}

// ---------- counters, brawlers, maps ----------
function wrBar(x, g) { return '<div class="pf-wr"><i style="width:' + Math.round(x * 100) + '%" class="' + (x >= 0.55 ? 'pos' : x < 0.45 ? 'neg' : '') + '"></i></div><b class="pf-wrn">' + pctS(x) + '</b><span class="dim pf-g">' + g + '</span>'; }
function countersHtml(P) {
  const c = BOI.counters(P, 3);
  const list = arr => arr.length ? arr.slice(0, 6).map(x => '<div class="pf-li">' + bPic(P, x.k, 30) + '<span class="ell pf-ln">' + esc(bName(P, x.k)) + '</span>' + wrBar(x.wr, x.w + '/' + x.g) + '</div>').join('') : '<div class="pf-empty sm">' + t('pf_none_yet') + '</div>';
  return '<h2><span class=\"hi\">' + IC('swords') + '</span>' + t('pf_counters') + '</h2><p class="hint" style="margin:-6px 0 10px">' + t('pf_counters_sub') + '</p>' +
    '<div class="pf-sub">' + t('pf_foes') + '</div>' + list(c.foes) + '<div class="pf-sub" style="margin-top:14px">' + t('pf_mates') + '</div>' + list(c.mates);
}
function brawlersHtml(P) {
  const b = BOI.groupBy(P, 'b').slice(0, 9);
  return '<h2><span class=\"hi\">' + IC('brawlers') + '</span>' + t('pf_brawlers') + '</h2>' + (b.length ? b.map(x => '<div class="pf-li">' + bPic(P, x.k, 30) + '<span class="ell pf-ln">' + esc(bName(P, x.k)) + '</span>' + wrBar(x.wr, x.g + ' ' + t('pf_b_games')) +
    '<span class="pf-d ' + (x.d > 0 ? 'pos' : x.d < 0 ? 'neg' : '') + '">' + (x.dn ? sgn(x.d) : '') + '</span></div>').join('') : '<div class="pf-empty sm">' + t('pf_none_yet') + '</div>');
}
function mapsHtml(P) {
  const byMap = {}; BOI.groupBy(P, 'map').forEach(x => byMap[x.k] = x);
  const bestOn = map => { const sub = { matches: BOI.ranked(P).filter(m => m.map === map) }; const b = BOI.groupBy(sub, 'b').filter(x => x.g >= 2).sort((a, c) => c.wr - a.wr || c.g - a.g)[0]; return b ? bName(P, b.k) : null; };
  const skip = /showdown|duels|bossFight|roboRumble|bigGame|takedown|lastStand|soloRanked/i;
  const ev = (Array.isArray(P.events) ? P.events : []).map(e => e && e.event).filter(e => e && e.map && !skip.test(e.mode || ''));
  const seen = {}, rot = ev.filter(e => !seen[e.map] && (seen[e.map] = 1));
  const row = (mode, map) => { const x = byMap[map], b = bestOn(map); return '<div class="pf-li map"><span class="pf-mode">' + IC('map') + '</span><div class="pf-mi grow"><b class="ell">' + esc(map) + '</b><span class="dim ell">' + esc(modeName(mode)) + (b ? ' · ' + t('pf_best_on', { b: b }) : '') + '</span></div>' + (x ? wrBar(x.wr, x.w + '/' + x.g) : '<span class="dim">' + t('pf_not_played') + '</span>') + '</div>'; };
  const mine = Object.values(byMap).filter(x => !seen[x.k]).sort((a, b) => b.g - a.g).slice(0, 5);
  const modeOf = map => { const m = BOI.ranked(P).find(x => x.map === map); return m ? m.mode : ''; };
  return '<h2><span class=\"hi\">' + IC('map') + '</span>' + t('pf_maps') + '</h2><p class="hint" style="margin:-6px 0 10px">' + t('pf_maps_sub') + '</p>' +
    '<div class="pf-sub">' + t('pf_maps_rot') + '</div>' + (rot.length ? rot.slice(0, 8).map(e => row(e.mode, e.map)).join('') : '<div class="pf-empty sm">' + t('pf_maps_none') + '</div>') +
    (mine.length ? '<div class="pf-sub" style="margin-top:14px">' + t('pf_maps_mine') + '</div>' + mine.map(x => row(modeOf(x.k), x.k)).join('') : '') +
    '<p class="hint" style="margin:12px 0 0">' + t('pf_maps_meta') + '</p>';
}

// ---------- calendar, hours, sessions, records ----------
function calHtml(P) {
  const days = BOI.calendar(P, 120), first = new Date(days[0].t).getDay(), off = (first + 6) % 7; // weeks start on Monday
  const max = Math.max(20, ...days.map(d => Math.abs(d.d)));
  const cells = [];
  for (let i = 0; i < off; i++) cells.push('<i class="pf-c none"></i>');
  days.forEach(d => {
    const a = Math.min(1, Math.abs(d.d) / max), cls = d.d > 0 ? 'up' : d.d < 0 ? 'down' : d.g ? 'zero' : 'none';
    const tip = t('pf_cal_tip', { d: dDate(d.t, { weekday: 'short', day: 'numeric', month: 'short' }), g: d.g, e: sgn(d.d) });
    cells.push('<i class="pf-c ' + cls + '" style="--a:' + (0.25 + a * 0.75).toFixed(2) + '" title="' + esc(tip) + '"></i>');
  });
  const months = []; let lastM = -1;
  days.forEach((d, i) => { const m = new Date(d.t).getMonth(); if (m !== lastM) { lastM = m; months.push('<span style="grid-column:' + (Math.floor((i + off) / 7) + 1) + '">' + esc(new Date(d.t).toLocaleDateString(loc(), { month: 'short' })) + '</span>'); } });
  const tot = days.reduce((a, d) => a + d.d, 0), played = days.filter(d => d.g).length;
  return '<div class="pf-ch"><h2><span class="hi">' + IC('cal') + '</span>' + t('pf_cal') + '</h2><span class="hint">' + t('pf_cal_sub') + '</span></div>' +
    '<div class="pf-calrow"><div class="pf-calwrap"><div class="pf-months">' + months.join('') + '</div><div class="pf-cal">' + cells.join('') + '</div>' +
    '<div class="pf-legend"><span>−</span><i class="pf-c down" style="--a:1"></i><i class="pf-c down" style="--a:.5"></i><i class="pf-c zero"></i><i class="pf-c up" style="--a:.5"></i><i class="pf-c up" style="--a:1"></i><span>+</span></div></div>' +
    statsRow([[t('pf_change'), sgn(tot), tot > 0 ? 'pos' : tot < 0 ? 'neg' : ''], [t('pf_days'), fmtN(played)], [t('pf_matches_n'), fmtN(days.reduce((a, d) => a + d.g, 0))]]) + '</div>';
}
function hoursHtml(P) {
  const h = BOI.hours(P), al = BOI.afterLosses(P);
  const bars = h.map((x, i) => {
    const ok = x.g >= 3, wr = ok ? x.w / x.g : 0;
    return '<div class="pf-hb" title="' + i + ':00 · ' + (x.g ? pctS(x.w / x.g) + ' · ' + x.g : '0') + '"><i class="' + (!ok ? 'off' : wr >= 0.55 ? 'pos' : wr < 0.45 ? 'neg' : '') + '" style="height:' + (ok ? Math.max(6, wr * 100) : 4) + '%"></i><span>' + (i % 3 === 0 ? i : '') + '</span></div>';
  }).join('');
  const tl = al.map((x, i) => '<div class="pf-li"><span class="pf-ln">' + t('pf_tilt_k')[i] + '</span>' + (x.g ? wrBar(x.w / x.g, x.g) : '<span class="dim">—</span>') + '</div>').join('');
  return '<h2><span class=\"hi\">' + IC('clock') + '</span>' + t('pf_hours') + '</h2><p class="hint" style="margin:-6px 0 10px">' + t('pf_hours_sub') + '</p><div class="pf-hours">' + bars + '</div>' +
    '<div class="pf-sub" style="margin-top:14px">' + t('pf_tilt') + '</div>' + tl;
}
function spark(list, start) {
  const pts = [start]; let r = start; list.forEach(m => { if (m.d != null) r += Number(m.d); pts.push(r); });
  const lo = Math.min(...pts), hi = Math.max(...pts), w = 90, hh = 26;
  const d = pts.map((v, i) => (i ? 'L' : 'M') + (i / Math.max(1, pts.length - 1) * w).toFixed(1) + ' ' + (hh - 2 - (v - lo) / Math.max(1, hi - lo) * (hh - 4)).toFixed(1)).join('');
  return '<svg width="' + w + '" height="' + hh + '" class="pf-spark"><path d="' + d + '" fill="none" stroke="' + (r >= start ? 'var(--green)' : 'var(--red)') + '" stroke-width="2"/></svg>';
}
function dur(ms) { const m = Math.round(ms / 60000), h = Math.floor(m / 60); return h ? h + ' ' + t('h_short') + ' ' + (m % 60) + ' ' + t('min_short') : m + ' ' + t('min_short'); }
function sessionsHtml(P) {
  const ss = BOI.sessions(P).slice(-8).reverse();
  return '<h2><span class=\"hi\">' + IC('video') + '</span>' + t('pf_sessions') + '</h2><p class="hint" style="margin:-6px 0 10px">' + t('pf_sessions_sub') + '</p>' +
    (ss.length ? ss.map(s => '<div class="pf-li"><div class="pf-mi grow"><b>' + dDate(s.start, { weekday: 'short', day: 'numeric', month: 'short' }) + '</b><span class="dim">' + dTime(s.start) + '–' + dTime(s.end) + ' · ' + dur(s.end - s.start) + '</span></div>' +
      spark(s.list, 0) + '<span class="pf-g"><b class="pos">' + s.w + '</b>–<b class="neg">' + s.l + '</b></span><span class="pf-d ' + (s.delta > 0 ? 'pos' : s.delta < 0 ? 'neg' : '') + '">' + (s.known ? sgn(s.delta) : '') + '</span></div>').join('') : '<div class="pf-empty sm">' + t('pf_none_yet') + '</div>');
}
function recordsHtml(P) {
  const r = BOI.records(P), tile = (k, v, sub) => '<div class="pf-rec"><span>' + t(k) + '</span><b>' + v + '</b>' + (sub ? '<em>' + sub + '</em>' : '') + '</div>';
  return '<h2><span class=\"hi\">' + IC('trophy2') + '</span>' + t('pf_records') + '</h2><div class="pf-recs">' +
    tile('r_peak', r.peak ? fmtN(r.peak[1]) : '—', r.peak ? dDate(r.peak[0]) : '') +
    tile('r_winStreak', r.winStreak || '—') + tile('r_lossStreak', r.lossStreak || '—') +
    tile('r_bestSession', r.bestSession ? sgn(r.bestSession.delta) : '—', r.bestSession ? dDate(r.bestSession.start) : '') +
    tile('r_bestDay', r.bestDay ? sgn(r.bestDay.d) : '—', r.bestDay ? dDate(r.bestDay.t) : '') +
    tile('r_busiest', r.busiestDay ? r.busiestDay.g : '—', r.busiestDay ? dDate(r.busiestDay.t) : '') +
    tile('r_bigWin', r.bigWin ? sgn(r.bigWin.d) : '—', r.bigWin ? dDate(r.bigWin.t) : '') +
    tile('r_longest', r.longestSession ? r.longestSession.list.length + ' ' + t('pf_b_games') : '—', r.longestSession ? dDate(r.longestSession.start) : '') +
    tile('r_flawless', fmtN(r.flawless)) + tile('r_comebacks', fmtN(r.comebacks)) + '</div>';
}

// ---------- goal & friends ----------
function goalHtml(P) {
  const g = (PS.demo || !hasReal() ? P.goal : (S.server && S.server.settings ? { elo: S.server.settings.goalElo, date: S.server.settings.goalDate } : P.goal)) || {};
  const elo = myElo(P), pc = BOI.pace(P, elo, g.elo, g.date);
  let body = '';
  if (!(g.elo > 0)) body = '<p class="muted">' + t('pf_goal_none') + '</p>';
  else if (elo != null && elo >= g.elo) body = '<div class="pf-goaldone">' + IC('check') + t('pf_goal_done') + '</div>';
  else if (elo != null) {
    const gi = BOR.rankIndex({ rankedElo: g.elo }), base = Math.min(elo, (BOI.eloSeries(P, 0)[0] || [0, elo])[1]);
    const part = clamp((elo - base) / Math.max(1, g.elo - base), 0, 1);
    body = '<div class="pf-goalrow">' + rankImg(BOR.rankIndex({ rankedElo: elo }), 40) + '<div class="pf-bar big grow"><i style="width:' + (part * 100).toFixed(1) + '%"></i></div>' + rankImg(gi, 40) + '</div>' +
      '<div class="pf-goalnums"><div><b>' + fmtN(pc.left) + '</b><span>' + t('pf_left') + ' ELO</span></div><div><b>' + (pc.winsStraight != null ? pc.winsStraight : '—') + '</b><span>' + t('pf_wins_straight') + '</span></div>' +
      '<div><b>' + (pc.matches != null ? fmtN(pc.matches) : '—') + '</b><span>' + t('pf_at_pace') + '</span></div><div><b>' + (pc.perDay != null ? sgn(pc.perDay) : '—') + '</b><span>' + t('pf_pace_day') + '</span></div></div>' +
      (pc.avgWin != null && pc.avgLoss != null ? '<p class="hint" style="margin:8px 0 0">' + t('pf_avg', { w: Math.round(pc.avgWin), l: '−' + Math.round(-pc.avgLoss) }) + '</p>' : '') +
      (g.date ? '<p class="' + (pc.onTrack ? 'pos' : 'warnc') + '" style="margin:8px 0 0">' + (pc.onTrack ? t('pf_on_track', { d: dDate(g.date + 'T12:00') }) : t('pf_off_track', { d: dDate(g.date + 'T12:00'), n: Math.ceil(pc.needPerDay || 0) })) + '</p>'
        : pc.eta ? '<p class="hint" style="margin:8px 0 0">' + t('pf_eta', { d: dDate(pc.eta, { day: 'numeric', month: 'long' }) }) + '</p>' : '');
  }
  return '<h2><span class=\"hi\">' + IC('target') + '</span>' + t('pf_goal') + '</h2>' + body +
    '<div class="row pf-goalform"><div class="field grow"><label>' + t('pf_goal_elo') + '</label><input class="input" id="pfGoalElo" type="number" min="0" max="10000" step="50" value="' + (g.elo > 0 ? g.elo : '') + '" placeholder="' + (elo != null ? Math.ceil((elo + 300) / 250) * 250 : 6000) + '"' + (P.demo ? ' disabled' : '') + '></div>' +
    '<div class="field grow"><label>' + t('pf_goal_date') + '</label><input class="input" id="pfGoalDate" type="date" value="' + esc(g.date || '') + '"' + (P.demo ? ' disabled' : '') + '></div>' +
    '<button class="btn primary" id="pfGoalSave"' + (P.demo ? ' disabled' : '') + '>' + t('pf_goal_save') + '</button></div>';
}
function friendsHtml(P) {
  const fr = P.friends || {}, tags = P.demo ? Object.keys(fr).map(k => '#' + k) : ((S.server && S.server.settings && S.server.settings.friends) || []);
  const me = { n: (P.player && P.player.name) || t('pf_you'), e: myElo(P), me: true, pts: BOI.eloSeries(P, (P.now || Date.now()) - 30 * BOI.DAY).map(p => [p[0] / 1000, p[1]]) };
  const rows = [me].concat(tags.map(tg => { const k = tg.replace('#', ''), f = fr[k] || {}; return { tag: tg, n: f.n, e: f.e, miss: f.miss, pts: f.pts || [] }; }));
  rows.sort((a, b) => (b.e == null ? -1 : b.e) - (a.e == null ? -1 : a.e));
  const colors = ['#ffcf33', '#6cc4ff', '#ff7ab6', '#7dff9a', '#c59bff', '#ff9f5a', '#5ae0d0', '#f2f2f7', '#ff6b6b'];
  // race chart: the last 30 days
  const now = P.now || Date.now(), t0 = now - 30 * BOI.DAY, lines = rows.filter(r => r.pts && r.pts.length);
  let chart = '';
  const vals = []; lines.forEach(r => r.pts.forEach(p => { if (p[0] * 1000 >= t0) vals.push(p[1]); }));
  if (vals.length > 2 && lines.length > 1) {
    const W = 420, H = 150, lo = Math.min(...vals), hi = Math.max(...vals), y = v => 8 + (1 - (v - lo) / Math.max(1, hi - lo)) * (H - 16), x = s => (s * 1000 - t0) / (now - t0) * W;
    chart = '<svg class="pf-race" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' + lines.map(r => {
      const ci = colors[rows.indexOf(r) % colors.length], pts = r.pts.filter(p => p[0] * 1000 >= t0);
      if (!pts.length) return '';
      let d = ''; pts.forEach((p, i) => { d += (i ? 'H' + x(p[0]).toFixed(1) + 'V' : 'M' + x(p[0]).toFixed(1) + ' ') + y(p[1]).toFixed(1); });
      d += 'H' + W;
      return '<path d="' + d + '" fill="none" stroke="' + (r.me ? 'var(--acc)' : ci) + '" stroke-width="' + (r.me ? 3 : 2) + '"/>';
    }).join('') + '</svg>';
  }
  const list = rows.map((r, i) => {
    const ri = r.e != null ? BOR.rankIndex({ rankedElo: r.e }) : -1, ci = r.me ? 'var(--acc)' : colors[i % colors.length];
    return '<div class="pf-li' + (r.me ? ' me' : '') + '"><span class="pf-pos">' + (i + 1) + '</span><i class="pf-dot" style="background:' + ci + '"></i><span class="ell pf-ln grow">' + esc(r.n || r.tag) + (r.me ? ' <span class="tag">' + t('pf_you') + '</span>' : '') + '</span>' +
      (r.e != null ? rankImg(ri, 24) + '<b>' + fmtN(r.e) + '</b>' : '<span class="dim">' + (r.miss ? t('pf_friend_miss') : t('pf_friend_wait')) + '</span>') +
      (!r.me && !P.demo ? '<button class="btn icon ghost small" data-unfriend="' + esc(r.tag) + '" title="' + t('del_btn') + '">' + IC('x') + '</button>' : '') + '</div>';
  }).join('');
  return '<h2><span class=\"hi\">' + IC('friends') + '</span>' + t('pf_friends') + '</h2><p class="hint" style="margin:-6px 0 10px">' + t('pf_friends_sub') + '</p>' + chart + list +
    (!P.demo && tags.length < 8 ? '<div class="row" style="margin-top:10px"><input class="input grow" id="pfFriend" placeholder="' + esc(t('pf_friend_ph')) + '" maxlength="16"><button class="btn" id="pfFriendAdd">' + IC('plus') + t('pf_add_friend') + '</button></div>' : '');
}
function howHtml(P) {
  const on = !(S.server && S.server.settings && S.server.settings.scout === false);
  return '<h2><span class=\"hi\">' + IC('info') + '</span>' + t('pf_how') + '</h2><div class="pf-how"><ul class="steps"><li>' + t('pf_how1') + '</li><li>' + t('pf_how2') + '</li><li>' + t('pf_how3') + '</li></ul>' +
    '<div><label class="switch"><input type="checkbox" id="pfScout"' + (on ? ' checked' : '') + '><span class="sw"></span><span><b>' + t('pf_scout') + '</b><br><span class="hint">' + t('pf_scout_d') + '</span></span></label></div></div>';
}

// ---------- events ----------
function bindProfile(P) {
  const main = $('#main');
  const re = () => drawProfile(true);
  if ($('#pfDemoBtn')) $('#pfDemoBtn').onclick = () => { PS.demo = !PS.demo; re(); };
  $('#pfCardBtn').onclick = () => cardDialog(P);
  $('#pfWrapBtn').onclick = () => wrappedDialog(P);
  $$('#pfSeg button').forEach(b => b.onclick = () => { PS.seg = b.dataset.seg; $('#pfElo').innerHTML = eloHtml(P); bindProfile(P); });
  $$('#pfF button').forEach(b => b.onclick = () => { PS.f = b.dataset.f; PS.n = 15; re(); });
  if ($('#pfFb')) $('#pfFb').onchange = e => { PS.fb = e.target.value; PS.n = 15; re(); };
  if ($('#pfFm')) $('#pfFm').onchange = e => { PS.fm = e.target.value; PS.n = 15; re(); };
  if ($('#pfMore')) $('#pfMore').onclick = () => { PS.n += 30; re(); };
  $$('.pf-m .pf-mrow', main).forEach(r => r.onclick = () => { const k = r.parentNode.dataset.k; PS.open = PS.open === k ? null : k; re(); });
  // hover on the Elo graph
  const svg = $('#pfChart .pf-svg');
  if (svg && PS.chartPts && PS.chartPts.length) {
    const hov = $('#pfHover', svg), tip = $('#pfTip');
    svg.onmousemove = e => {
      const r = svg.getBoundingClientRect(), X = (e.clientX - r.left) / r.width * CW_;
      let best = PS.chartPts[0]; PS.chartPts.forEach(p => { if (Math.abs(p.x - X) < Math.abs(best.x - X)) best = p; });
      hov.style.display = ''; hov.firstChild.setAttribute('x1', best.x); hov.firstChild.setAttribute('x2', best.x); hov.lastChild.setAttribute('cx', best.x); hov.lastChild.setAttribute('cy', best.y);
      tip.textContent = best.label; tip.style.display = 'block';
      tip.style.left = clamp(best.x / CW_ * r.width, 60, r.width - 60) + 'px'; tip.style.top = (best.y / CH_ * r.height - 34) + 'px';
    };
    svg.onmouseleave = () => { hov.style.display = 'none'; tip.style.display = 'none'; };
  }
  if ($('#pfGoalSave')) $('#pfGoalSave').onclick = async () => {
    const v = Math.round(+$('#pfGoalElo').value || 0), d = $('#pfGoalDate').value || '';
    await api('POST', '/api/settings', { goalElo: clamp(v, 0, 10000), goalDate: d });
    await loadState(); await loadProfile(true); toast(t('pf_goal_saved')); re();
  };
  const saveFriends = async list => { await api('POST', '/api/settings', { friends: list }); await loadState(); toast(t('saved')); setTimeout(async () => { await loadProfile(true); if (S.view === 'prof') drawProfile(true); }, 4000); re(); };
  if ($('#pfFriendAdd')) {
    const add = () => { const v = $('#pfFriend').value.trim(); if (!v) return; saveFriends(((S.server.settings.friends) || []).concat([v])); };
    $('#pfFriendAdd').onclick = add; $('#pfFriend').onkeydown = e => { if (e.key === 'Enter') add(); };
  }
  $$('[data-unfriend]', main).forEach(b => b.onclick = () => saveFriends(((S.server.settings.friends) || []).filter(x => x !== b.dataset.unfriend)));
  if ($('#pfScout')) $('#pfScout').onchange = async e => { await api('POST', '/api/settings', { scout: e.target.checked }); await loadState(); toast(t('saved')); };
}

// ---------- player card (saved as a picture) ----------
function loadImg(src) { return new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }); }
async function drawCard(cv, P) {
  const p = P.player || {}, elo = myElo(P), i = BOR.rankIndex(p.rankedElo != null ? p : { rankedElo: elo }), c = BOR.COLORS[(i >= 0 ? BOR.RANKS[i][0] : 'MYTHIC').split(' ')[0]] || BOR.COLORS.MYTHIC;
  const cd = BOI.card(P, elo), ms = BOI.ranked(P), w = ms.filter(m => m.r === 'w').length, br = BOI.groupBy(P, 'b')[0];
  const x = cv.getContext('2d'), W = cv.width, H = cv.height, F = "'Lilita One', 'Rubik', sans-serif";
  try { await document.fonts.load('40px "Lilita One"'); } catch (e) { }
  const rr = (x0, y0, w0, h0, r) => { x.beginPath(); x.moveTo(x0 + r, y0); x.arcTo(x0 + w0, y0, x0 + w0, y0 + h0, r); x.arcTo(x0 + w0, y0 + h0, x0, y0 + h0, r); x.arcTo(x0, y0 + h0, x0, y0, r); x.arcTo(x0, y0, x0 + w0, y0, r); x.closePath(); };
  x.clearRect(0, 0, W, H);
  // frame
  let g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#ffffff'); g.addColorStop(0.2, c[0]); g.addColorStop(0.65, c[1]); g.addColorStop(1, '#000');
  rr(10, 10, W - 20, H - 20, 46); x.fillStyle = g; x.fill(); x.lineWidth = 6; x.strokeStyle = '#000'; x.stroke();
  g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#22284a'); g.addColorStop(1, '#0b0d1c');
  rr(26, 26, W - 52, H - 52, 34); x.fillStyle = g; x.fill();
  const rg = x.createRadialGradient(W * 0.3, H * 0.22, 10, W * 0.3, H * 0.22, W * 0.8); rg.addColorStop(0, c[0] + '88'); rg.addColorStop(1, 'transparent');
  x.fillStyle = rg; rr(26, 26, W - 52, H - 52, 34); x.fill();
  const text = (s, X, Y, size, col, align, stroke) => { x.font = size + 'px ' + F; x.textAlign = align || 'left'; x.lineJoin = 'round'; x.lineWidth = stroke == null ? Math.max(3, size / 9) : stroke; x.strokeStyle = '#000'; if (x.lineWidth) x.strokeText(s, X, Y); x.fillStyle = col || '#fff'; x.fillText(s, X, Y); };
  // overall and rank
  text(cd.ovr != null ? String(cd.ovr) : '—', 70, 150, 110, '#ffe14d');
  text(t('c_ovr'), 76, 192, 30, '#fff');
  const ri = i >= 0 ? await loadImg(BOR.rankSrc(i)) : null;
  if (ri) x.drawImage(ri, W - 250, 50, 190, 190);
  text(rankName(i).toUpperCase(), W - 155, 270, 30, c[0], 'center');
  // name
  const name = String(p.name || 'Player');
  let fs = 66; x.font = fs + 'px ' + F; while (x.measureText(name).width > W - 120 && fs > 30) { fs -= 2; x.font = fs + 'px ' + F; }
  text(name, W / 2, 360, fs, '#fff', 'center');
  text(fmtN(elo) + ' ELO', W / 2, 410, 36, '#ffe14d', 'center');
  x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(70, 440, W - 140, 3);
  // six stats
  const keys = ['close', 'comeback', 'decider', 'star', 'tilt', 'stamina'];
  keys.forEach((k, n) => {
    const col = n % 2, row = Math.floor(n / 2), X = col ? W / 2 + 40 : 90, Y = 510 + row * 76, v = cd.stats[k];
    text(v != null ? String(v) : '—', X, Y, 56, v == null ? '#8b90a8' : v >= 75 ? '#5dff83' : v >= 60 ? '#ffe14d' : '#ff8a6b');
    text(t('c_' + k), X + 92, Y - 4, 34, '#fff');
  });
  x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(70, 735, W - 140, 3);
  text((ms.length ? Math.round(w / ms.length * 100) + '%' : '—') + (S.lang === 'en' ? ' wins' : ' перемог'), 90, 790, 30, '#fff', 'left', 4);
  text(br ? bName(P, br.k) : '', W - 90, 790, 30, '#fff', 'right', 4);
  x.font = '18px ' + F; x.textAlign = 'center'; x.fillStyle = 'rgba(255,255,255,.55)';
  x.fillText('YBrawl Studio · ' + (S.lang === 'en' ? 'fan-made, not affiliated with Supercell' : 'фанатський проєкт, не пов’язаний із Supercell'), W / 2, H - 46);
}
function cardDialog(P) {
  modal('<div class="row"><h2 class="grow" style="margin:0">' + t('pf_card_t') + '</h2><button class="btn icon ghost" data-x>' + IC('x') + '</button></div>' +
    '<div class="pf-cardbox"><canvas id="pfCv" width="640" height="900"></canvas></div><div class="row" style="justify-content:center"><button class="btn primary" id="pfCardSave">' + IC('download') + t('pf_card_save') + '</button></div>',
  async (m, close) => {
    $('[data-x]', m).onclick = close;
    m.style.width = 'min(560px,100%)';
    await drawCard($('#pfCv', m), P);
    $('#pfCardSave', m).onclick = () => {
      const a = document.createElement('a'); a.href = $('#pfCv', m).toDataURL('image/png');
      a.download = 'ybrawl-card-' + String((P.player && P.player.name) || 'player').replace(/[^\w\-]+/g, '_') + '.png';
      document.body.appendChild(a); a.click(); a.remove(); toast(t('pf_card_saved'));
    };
  });
}

// ---------- Wrapped ----------
function wrappedDialog(P) {
  let period = 'week', slide = 0;
  const range = () => { const now = P.now || Date.now(); return period === 'week' ? [now - 7 * BOI.DAY, now] : period === 'month' ? [now - 30 * BOI.DAY, now] : [0, now]; };
  modal('<div id="pfW"></div>', (m, close) => {
    m.classList.add('pf-wmodal');
    const draw = () => {
      const [a, b] = range(), w = BOI.wrapped(P, a, b);
      const slides = [];
      if (w.games) {
        slides.push(['games', t('w1'), fmtN(w.games), t('w1b')]);
        slides.push(['wins', pctS(w.wr), w.wins + '–' + w.losses, t('w2')]);
        if (w.startElo != null && w.endElo != null) slides.push(['elo', t('w3'), sgn(w.endElo - w.startElo), fmtN(w.startElo) + ' → ' + fmtN(w.endElo)]);
        if (w.brawler) slides.push(['brawler', t('w4'), bName(P, w.brawler.k), t('w4b', { g: w.brawler.g, wr: pctS(w.brawler.wr) }), w.brawler.k]);
        if (w.bestMap) slides.push(['map', t('w5'), w.bestMap.k, pctS(w.bestMap.wr) + ' · ' + w.bestMap.g + ' ' + t('pf_b_games')]);
        if (w.bestHour != null) slides.push(['hour', t('w6'), w.bestHour + ':00', '']);
        slides.push(['streak', t('w7'), String(w.winStreak), t('w7b', { c: w.comebacks, f: w.flawless })]);
        if (w.dna.strongest) slides.push(['dna', t('w8'), t('sk_' + w.dna.strongest), w.dna.skills[w.dna.strongest].v + ' / 100']);
        slides.push(['time', t('w9'), dur(w.seconds * 1000), w.sessions + ' ' + t('pf_sess_n')]);
      }
      slide = clamp(slide, 0, Math.max(0, slides.length - 1));
      const s = slides[slide];
      $('#pfW', m).innerHTML = '<div class="row"><div class="seg" id="pfWp">' + ['week', 'month', 'all'].map(k => '<button data-p="' + k + '" class="' + (period === k ? 'on' : '') + '">' + t('w_' + k) + '</button>').join('') + '</div><span class="grow"></span><button class="btn icon ghost" data-x>' + IC('x') + '</button></div>' +
        (s ? '<div class="pf-slide s-' + s[0] + '"><div class="pf-sk">' + esc(s[1]) + '</div>' + (s[4] ? bPic(P, s[4], 120) : '') + '<div class="pf-sv">' + esc(s[2]) + '</div><div class="pf-ss">' + esc(s[3]) + '</div></div>' +
          '<div class="pf-dots">' + slides.map((x, i) => '<i class="' + (i === slide ? 'on' : '') + '"></i>').join('') + '</div>' +
          '<div class="row" style="justify-content:space-between"><button class="btn" id="pfWb"' + (slide ? '' : ' disabled') + '>' + IC('left') + t('w_prev') + '</button><button class="btn primary" id="pfWn">' + (slide < slides.length - 1 ? t('w_next') + IC('right') : t('w_close')) + '</button></div>'
          : '<div class="pf-empty">' + t('w_empty') + '</div>');
      $('[data-x]', m).onclick = close;
      $$('#pfWp button', m).forEach(btn => btn.onclick = () => { period = btn.dataset.p; slide = 0; draw(); });
      if ($('#pfWb', m)) $('#pfWb', m).onclick = () => { slide--; draw(); };
      if ($('#pfWn', m)) $('#pfWn', m).onclick = () => { if (slide < slides.length - 1) { slide++; draw(); } else close(); };
    };
    draw();
    m.parentNode.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && $('#pfWn', m)) $('#pfWn', m).click(); if (e.key === 'ArrowLeft' && $('#pfWb', m)) $('#pfWb', m).click(); });
    m.parentNode.tabIndex = -1; m.parentNode.focus();
  });
}
