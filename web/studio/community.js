// YBrawl Studio: "Overlays from players". Accounts and the gallery live in the owner's Firebase project
// (Auth with email + password, Firestore). Everyone can browse approved overlays without an account;
// publishing needs an account; nothing is shown to others until the owner (ADMIN email) approves it.
// The web config below is not a secret: Firestore security rules decide who may read and write.
const FIREBASE = {
  apiKey: 'AIzaSyDNA5MWEwPdrkxkVxMQPxTPPagMKyf7m-8',
  projectId: 'ybrawlstudio',
  adminUid: '8AXyln4WGbdhw1Y8hU7oSlFdS6s1' // the owner's User UID (not the email: this file is public). The rules check the same UID.
};

const CW = {
  uk: {
    nav_gal: 'Від гравців', gal_title: 'Оверлеї від гравців', gal_sub: 'Оверлеї, які зробили інші гравці. Додай собі будь-який одним натиском.',
    gal_off: 'Розділ ще не підключений. Автор програми скоро його увімкне.', gal_empty: 'Поки що тут порожньо. Стань першим!',
    gal_add: 'Додати собі', gal_added: 'Додано до твоїх оверлеїв', gal_by: 'від {a}', gal_err: 'Не вдалося завантажити. Перевір інтернет.',
    acc: 'Акаунт', acc_in: 'Увійти', acc_up: 'Створити акаунт', acc_out: 'Вийти', acc_mail: 'Пошта', acc_pass: 'Пароль (від 6 символів)', acc_nick: 'Нік (його бачитимуть інші)',
    acc_hi: 'Ти увійшов як {n}', acc_bad: 'Неправильна пошта або пароль', acc_taken: 'Ця пошта вже зареєстрована', acc_weak: 'Пароль закороткий',
    acc_need: 'Щоб публікувати свої оверлеї, увійди або створи акаунт.', acc_verify: 'Ми надіслали лист для підтвердження пошти.',
    pub: 'Опублікувати', pub_t: 'Опублікувати оверлей', pub_pick: 'Який оверлей?', pub_name: 'Назва', pub_go: 'Надіслати', pub_ok: 'Надіслано! Оверлей з’явиться після перевірки.',
    pub_fail: 'Не вдалося надіслати', mine: 'Мої публікації', st_wait: 'чекає перевірки', st_ok: 'опубліковано', del: 'Видалити', del_q: 'Видалити цю публікацію?',
    adm: 'Перевірка (тільки для тебе)', adm_ok: 'Схвалити', adm_none: 'Нових оверлеїв немає', adm_done: 'Схвалено'
  },
  en: {
    nav_gal: 'From players', gal_title: 'Overlays from players', gal_sub: 'Overlays other players made. Add any of them with one press.',
    gal_off: 'This section isn’t connected yet. The app’s author will turn it on soon.', gal_empty: 'Nothing here yet. Be the first!',
    gal_add: 'Add to mine', gal_added: 'Added to your overlays', gal_by: 'by {a}', gal_err: 'Could not load. Check your internet.',
    acc: 'Account', acc_in: 'Sign in', acc_up: 'Create account', acc_out: 'Sign out', acc_mail: 'Email', acc_pass: 'Password (6+ characters)', acc_nick: 'Nickname (others will see it)',
    acc_hi: 'Signed in as {n}', acc_bad: 'Wrong email or password', acc_taken: 'This email is already registered', acc_weak: 'The password is too short',
    acc_need: 'Sign in or create an account to publish your overlays.', acc_verify: 'We sent you an email to confirm your address.',
    pub: 'Publish', pub_t: 'Publish an overlay', pub_pick: 'Which overlay?', pub_name: 'Name', pub_go: 'Send', pub_ok: 'Sent! It will appear once it’s checked.',
    pub_fail: 'Could not send', mine: 'My posts', st_wait: 'waiting for a check', st_ok: 'published', del: 'Delete', del_q: 'Delete this post?',
    adm: 'Review (only you)', adm_ok: 'Approve', adm_none: 'No new overlays', adm_done: 'Approved'
  }
};
Object.assign(CW.uk, {
  gal_title: 'Галерея гравців', gal_sub: 'Готові оверлеї від інших гравців. Сподобався — натисни «Додати собі».',
  gal_empty: 'Поки що тут порожньо. Опублікуй свій першим!', pub: 'Опублікувати свій', pub_go: 'Опублікувати', tab_all: 'Усі', mine: 'Мої публікації', adm: 'Перевірка',
  mine_empty: 'Ти ще нічого не публікував.', acc_guest: 'Переглядати й додавати можна без акаунта.', acc_new: 'Немає акаунта? Створити', acc_have: 'Вже є акаунт? Увійти',
  acc_forgot: 'Забув пароль?', acc_reset_sent: 'Лист для зміни пароля надіслано на пошту', acc_mail_first: 'Спочатку впиши пошту', acc_mail_note: 'Пошта потрібна тільки для входу, інші її не бачать.',
  share_t: 'Поділитися «{n}»', share_all: 'Показати всім гравцям', share_all_d: 'Оверлей з’явиться в Галереї. Інші побачать його й твій нік, пошту не побачать.', share_all_b: 'Опублікувати в галереї',
  share_file: 'Надіслати другові', share_file_d: 'Збережеться файл. Друг натисне «Імпорт з файлу» й отримає такий самий оверлей.', share_file_b: 'Зберегти файл', close: 'Закрити',
  pub_note: 'Спочатку автор програми перегляне оверлей, і тоді його побачать усі.', pub_note_adm: 'Ти автор, тому оверлей з’явиться в галереї відразу.',
  pub_done: 'Опубліковано!', pub_none: 'Спочатку створи хоч один оверлей', pub_empty: 'Цей оверлей порожній, додай у нього щось', pub_big: 'Картинки в оверлеї завеликі для галереї'
});
Object.assign(CW.en, {
  gal_title: 'Player gallery', gal_sub: 'Ready overlays from other players. Like one? Press “Add to mine”.',
  gal_empty: 'Nothing here yet. Publish yours first!', pub: 'Publish yours', pub_go: 'Publish', tab_all: 'All', mine: 'My posts', adm: 'Review',
  mine_empty: 'You haven’t published anything yet.', acc_guest: 'You can browse and add overlays without an account.', acc_new: 'No account? Create one', acc_have: 'Have an account? Sign in',
  acc_forgot: 'Forgot the password?', acc_reset_sent: 'We emailed you a password reset link', acc_mail_first: 'Type your email first', acc_mail_note: 'The email is only for signing in; others never see it.',
  share_t: 'Share “{n}”', share_all: 'Show to all players', share_all_d: 'The overlay appears in the Gallery. Others see it and your nickname, not your email.', share_all_b: 'Publish to the gallery',
  share_file: 'Send to a friend', share_file_d: 'A file is saved. Your friend presses “Import from file” and gets the same overlay.', share_file_b: 'Save the file', close: 'Close',
  pub_note: 'The app’s author checks the overlay first, then everyone sees it.', pub_note_adm: 'You are the author, so it appears in the gallery right away.',
  pub_done: 'Published!', pub_none: 'Make at least one overlay first', pub_empty: 'This overlay is empty, add something to it', pub_big: 'The pictures in this overlay are too big for the gallery'
});
const ct = (k, v) => { let s = (CW[S.lang] || CW.uk)[k] || CW.uk[k] || k; for (const x in v || {}) s = s.replace('{' + x + '}', v[x]); return s; };
const galOn = () => !!(FIREBASE.apiKey && FIREBASE.projectId);

// ---------- account (Firebase Auth REST) ----------
const AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts:';
function acc() { try { return JSON.parse(localStorage.getItem('ybs_acc') || 'null'); } catch (e) { return null; } }
function setAcc(a) { if (a) localStorage.setItem('ybs_acc', JSON.stringify(a)); else localStorage.removeItem('ybs_acc'); }
async function authCall(path, body) {
  const r = await fetch(AUTH + path + '?key=' + encodeURIComponent(FIREBASE.apiKey), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) throw new Error((j.error && j.error.message) || 'ERR');
  return j;
}
function keep(j, nick) {
  const a = { uid: j.localId, email: j.email, nick: nick || j.displayName || (j.email || '').split('@')[0], id: j.idToken, refresh: j.refreshToken, exp: Date.now() + (Number(j.expiresIn) || 3600) * 1000 - 60000 };
  setAcc(a); return a;
}
async function token() {
  const a = acc(); if (!a) return null;
  if (Date.now() < a.exp) return a.id;
  const r = await fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(FIREBASE.apiKey), {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.refresh) });
  if (!r.ok) { setAcc(null); return null; }
  const j = await r.json();
  a.id = j.id_token; a.refresh = j.refresh_token; a.exp = Date.now() + (Number(j.expires_in) || 3600) * 1000 - 60000; setAcc(a);
  return a.id;
}
const isAdmin = () => { const a = acc(); return !!(a && FIREBASE.adminUid && a.uid === FIREBASE.adminUid); };

// ---------- gallery (Firestore REST) ----------
const DB = () => 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(FIREBASE.projectId) + '/databases/(default)/documents';
function fromDoc(d) {
  const f = d.fields || {}, v = k => f[k] ? (f[k].stringValue != null ? f[k].stringValue : f[k].booleanValue != null ? f[k].booleanValue : f[k].integerValue != null ? Number(f[k].integerValue) : null) : null;
  let layout = null; try { layout = JSON.parse(v('layout')); } catch (e) { layout = null; }
  return { id: d.name.split('/').pop(), name: v('name') || '', author: v('author') || '', uid: v('uid'), approved: v('approved') === true, created: v('created') || 0, layout };
}
async function query(where, auth) {
  const h = { 'Content-Type': 'application/json' };
  if (auth) { const tk = await token(); if (tk) h.Authorization = 'Bearer ' + tk; }
  const q = { structuredQuery: { from: [{ collectionId: 'overlays' }], where: { fieldFilter: { field: { fieldPath: where[0] }, op: 'EQUAL', value: where[1] } }, limit: 300 } };
  const r = await fetch(DB() + ':runQuery', { method: 'POST', headers: h, body: JSON.stringify(q) });
  if (!r.ok) throw new Error('query ' + r.status);
  return (await r.json()).filter(x => x.document).map(x => fromDoc(x.document)).filter(o => validLayout(o.layout)).sort((a, b) => b.created - a.created);
}
async function docCall(method, path, body) {
  const tk = await token(); if (!tk) throw new Error('auth');
  const r = await fetch(DB() + path, { method, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: body ? JSON.stringify(body) : undefined });
  if (!r.ok) throw new Error(method + ' ' + r.status);
  return method === 'DELETE' ? null : r.json();
}

// ---------- page ----------
let GAL = { list: null, mine: null, pending: null, err: false, tab: 'all' };
async function loadGallery() {
  if (!galOn()) return;
  GAL.err = false;
  try {
    GAL.list = await query(['approved', { booleanValue: true }], false);
    const a = acc();
    GAL.mine = a ? await query(['uid', { stringValue: a.uid }], true) : null;
    GAL.pending = isAdmin() ? await query(['approved', { booleanValue: false }], true) : null;
  } catch (e) { GAL.err = true; }
  if (S.view === 'gal') renderCommunity(true);
}
function galCard(g, kind) {
  const del = '<button class="btn danger small" data-g="del" title="' + ct('del') + '">' + IC('trash') + '</button>';
  const add = '<button class="btn primary small main" data-g="add">' + IC('plus') + ct('gal_add') + '</button>';
  const acts = kind === 'adm' ? '<button class="btn primary small main" data-g="ok">' + IC('check') + ct('adm_ok') + '</button>' + add.replace('primary small main', 'small') + del
    : kind === 'mine' ? '<span class="tag grow">' + ct(g.approved ? 'st_ok' : 'st_wait') + '</span>' + del
      : add + (isAdmin() ? del : '');
  return '<div class="ocard gcard" data-gid="' + esc(g.id) + '"><div class="thumb checker"></div><div class="info"><div class="title"><b title="' + esc(g.name) + '">' + esc(g.name) + '</b>' +
    '<span class="tag">' + g.layout.w + '×' + g.layout.h + '</span></div><div class="hint" style="margin-top:-6px">' + esc(ct('gal_by', { a: g.author })) + '</div><div class="acts2">' + acts + '</div></div></div>';
}
function renderCommunity(loaded) {
  const main = $('#main'), a = acc();
  if (!galOn()) { main.innerHTML = '<div class="page"><div class="page-inner"><div class="phead"><h1>' + ct('gal_title') + '</h1></div><p class="sub">' + ct('gal_off') + '</p></div></div>'; return; }
  if (!loaded) loadGallery();
  if (GAL.tab === 'mine' && !a) GAL.tab = 'all';
  if (GAL.tab === 'adm' && !isAdmin()) GAL.tab = 'all';
  const tabs = [['all', ct('tab_all'), GAL.list, 'pub', ct('gal_empty')]];
  if (a) tabs.push(['mine', ct('mine'), GAL.mine, 'mine', ct('mine_empty')]);
  if (isAdmin()) tabs.push(['adm', ct('adm'), GAL.pending, 'adm', ct('adm_none')]);
  const cur = tabs.find(x => x[0] === GAL.tab), list = cur[2];
  const accLine = a ? '<span class="muted">' + IC('user') + ' ' + esc(ct('acc_hi', { n: a.nick })) + '</span><button class="btn small ghost" id="gOut">' + ct('acc_out') + '</button>'
    : '<span class="muted">' + ct('acc_guest') + '</span><button class="btn small" id="gIn">' + ct('acc_in') + '</button><button class="btn small ghost" id="gUp">' + ct('acc_up') + '</button>';
  main.innerHTML = '<div class="page"><div class="page-inner"><div class="phead"><h1 class="grow">' + ct('gal_title') + '</h1><button class="btn icon" id="gRe">' + IC('refresh') + '</button><button class="btn primary" id="gPub">' + IC('upload') + ct('pub') + '</button></div>' +
    '<p class="sub" style="margin-top:-10px">' + ct('gal_sub') + '</p><div class="row" style="margin-bottom:16px">' + accLine + '</div>' +
    (tabs.length > 1 ? '<div class="seg galtabs">' + tabs.map(x => '<button data-tab="' + x[0] + '" class="' + (x[0] === GAL.tab ? 'on' : '') + '">' + x[1] + (x[2] && x[0] !== 'all' ? ' (' + x[2].length + ')' : '') + '</button>').join('') + '</div>' : '') +
    (GAL.err ? '<p class="hint">' + ct('gal_err') + '</p>' : '') +
    (list && list.length ? '<div class="grid">' + list.map(g => galCard(g, cur[3])).join('') + '</div>' : GAL.err ? '' : '<p class="empty">' + (list ? cur[4] : '…') + '</p>') + '</div></div>';
  const d = BOR.demoData();
  $$('.gcard', main).forEach(c => { const g = list.find(x => x.id === c.dataset.gid); if (g) requestAnimationFrame(() => thumb(c.querySelector('.thumb'), g.layout, d)); });
  $$('[data-g]', main).forEach(b => b.onclick = () => galAction(b.dataset.g, list.find(x => x.id === b.closest('.gcard').dataset.gid)));
  $$('[data-tab]', main).forEach(b => b.onclick = () => { GAL.tab = b.dataset.tab; renderCommunity(true); });
  $('#gRe').onclick = () => loadGallery();
  if ($('#gIn')) $('#gIn').onclick = () => accDialog(false);
  if ($('#gUp')) $('#gUp').onclick = () => accDialog(true);
  if ($('#gOut')) $('#gOut').onclick = () => { setAcc(null); GAL.mine = GAL.pending = null; renderCommunity(true); };
  $('#gPub').onclick = () => publishDialog();
}
const approve = id => docCall('PATCH', '/overlays/' + id + '?updateMask.fieldPaths=approved', { fields: { approved: { booleanValue: true } } });
async function galAction(act, g) {
  if (!g) return;
  if (act === 'add') {
    const o = JSON.parse(JSON.stringify(g.layout));
    o.id = uid(); o.template = false; o.group = ''; delete o.preset; delete o.archived; o.name = freeName(String(g.name).slice(0, 60));
    o.els.forEach(e => { e.id = String(e.id).replace(/[^\w-]/g, '').slice(0, 30) || uid('e'); });
    await putNow(o); S.overlays.push(o); toast(ct('gal_added')); return;
  }
  if (act === 'ok') { try { await approve(g.id); toast(ct('adm_done')); } catch (e) { toast(ct('pub_fail')); } return loadGallery(); }
  if (act === 'del') confirmBox(ct('del_q'), ct('del'), async () => { try { await docCall('DELETE', '/overlays/' + g.id); } catch (e) { toast(ct('pub_fail')); } loadGallery(); });
}
// Sign in or create an account; `after` runs once signed in (for example, go on to publishing).
function accDialog(up, after) {
  modal('<h2>' + ct(up ? 'acc_up' : 'acc_in') + '</h2>' + (up ? '<div class="field"><label>' + ct('acc_nick') + '</label><input class="input" id="aNick" maxlength="24"></div>' : '') +
    '<div class="field"><label>' + ct('acc_mail') + '</label><input class="input" id="aMail" type="email"></div><div class="field"><label>' + ct('acc_pass') + '</label><input class="input" id="aPass" type="password"></div>' +
    '<p class="hint" style="margin-top:0">' + ct('acc_mail_note') + '</p><p class="err" id="aErr"></p>' +
    '<button class="btn primary big" style="width:100%" data-y>' + ct(up ? 'acc_up' : 'acc_in') + '</button>' +
    '<div class="row" style="justify-content:space-between;margin-top:12px"><button class="linkbtn" id="aSwap">' + ct(up ? 'acc_have' : 'acc_new') + '</button>' +
    (up ? '' : '<button class="linkbtn" id="aForgot">' + ct('acc_forgot') + '</button>') + '<button class="linkbtn" data-x>' + t('cancel') + '</button></div>',
  (m, close) => {
    m.classList.add('narrow');
    const err = s => { $('#aErr', m).textContent = s; };
    $('[data-x]', m).onclick = close;
    $('#aSwap', m).onclick = () => { close(); accDialog(!up, after); };
    if ($('#aForgot', m)) $('#aForgot', m).onclick = async () => {
      const mail = $('#aMail', m).value.trim();
      if (!mail) return err(ct('acc_mail_first'));
      try { await authCall('sendOobCode', { requestType: 'PASSWORD_RESET', email: mail }); err(''); toast(ct('acc_reset_sent')); } catch (e) { err(ct('acc_bad')); }
    };
    m.onkeydown = e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') $('[data-y]', m).click(); };
    $('[data-y]', m).onclick = async () => {
      const mail = $('#aMail', m).value.trim(), pass = $('#aPass', m).value, nick = up ? $('#aNick', m).value.trim().slice(0, 24) : '';
      $('[data-y]', m).disabled = true;
      try {
        let j = await authCall(up ? 'signUp' : 'signInWithPassword', { email: mail, password: pass, returnSecureToken: true });
        if (up) {
          j = Object.assign(j, await authCall('update', { idToken: j.idToken, displayName: nick || mail.split('@')[0], returnSecureToken: true }));
          authCall('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: j.idToken }).catch(() => {});
          toast(ct('acc_verify'));
        }
        keep(j, up ? nick : '');
        close(); loadGallery(); if (S.view === 'gal') renderCommunity(true);
        if (after) after();
      } catch (e) {
        const c = e.message || '';
        $('[data-y]', m).disabled = false;
        err(/EXISTS/.test(c) ? ct('acc_taken') : /WEAK/.test(c) ? ct('acc_weak') : ct('acc_bad'));
      }
    };
    $('input', m).focus();
  });
}
// "Share" on an overlay: publish to the gallery, or save a file for a friend.
function shareDialog(o) {
  if (!o) return;
  modal('<h2>' + esc(ct('share_t', { n: o.name })) + '</h2><div class="choices">' +
    '<div class="choice"><h3>' + IC('globe') + ct('share_all') + '</h3><p>' + ct('share_all_d') + '</p><button class="btn primary" id="shPub">' + IC('upload') + ct('share_all_b') + '</button></div>' +
    '<div class="choice"><h3>' + IC('download') + ct('share_file') + '</h3><p>' + ct('share_file_d') + '</p><button class="btn" id="shFile">' + IC('download') + ct('share_file_b') + '</button></div>' +
    '</div><div class="row" style="justify-content:flex-end"><button class="btn" data-x>' + ct('close') + '</button></div>',
  (m, close) => {
    $('[data-x]', m).onclick = close;
    $('#shFile', m).onclick = () => { close(); exportFile(o); };
    $('#shPub', m).onclick = () => { close(); publishDialog(o); };
  });
}
function publishDialog(pre) {
  if (!galOn()) return toast(ct('gal_off'));
  const list = overlays().filter(o => !o.archived);
  if (!list.length) return toast(ct('pub_none'));
  if (!acc()) return accDialog(false, () => publishDialog(pre));
  modal('<h2>' + ct('pub_t') + '</h2><div class="thumb checker pubthumb"></div><div class="field"><label>' + ct('pub_pick') + '</label><select class="input" id="pPick">' +
    list.map(o => '<option value="' + esc(o.id) + '"' + (pre && pre.id === o.id ? ' selected' : '') + '>' + esc(o.name) + '</option>').join('') + '</select></div>' +
    '<div class="field"><label>' + ct('pub_name') + '</label><input class="input" id="pName" maxlength="40"></div>' +
    '<p class="hint" style="margin-top:0">' + ct(isAdmin() ? 'pub_note_adm' : 'pub_note') + '</p>' +
    '<div class="row" style="justify-content:flex-end"><button class="btn" data-x>' + t('cancel') + '</button><button class="btn primary" data-y>' + IC('upload') + ct('pub_go') + '</button></div>',
  (m, close) => {
    m.classList.add('narrow');
    const picked = () => byId($('#pPick', m).value);
    const show = () => {
      const o = picked(), box = $('.pubthumb', m);
      $('#pName', m).value = o ? o.name.slice(0, 40) : '';
      box.innerHTML = ''; if (o) requestAnimationFrame(() => thumb(box, o, BOR.demoData()));
    };
    $('#pPick', m).onchange = show; show();
    $('[data-x]', m).onclick = close;
    $('[data-y]', m).onclick = async () => {
      const o = picked(), a = acc(); if (!o || !a) return;
      if (!o.els.length) return toast(ct('pub_empty'));
      const layout = JSON.stringify({ w: o.w, h: o.h, els: o.els, lang: o.lang, scale: o.scale });
      if (layout.length >= 600000) return toast(ct('pub_big'));
      $('[data-y]', m).disabled = true;
      try {
        const doc = await docCall('POST', '/overlays', { fields: {
          name: { stringValue: ($('#pName', m).value.trim() || o.name).slice(0, 40) }, author: { stringValue: a.nick.slice(0, 24) }, uid: { stringValue: a.uid },
          approved: { booleanValue: false }, created: { integerValue: String(Date.now()) }, layout: { stringValue: layout } } });
        let live = false;
        if (isAdmin()) { try { await approve(doc.name.split('/').pop()); live = true; } catch (e) { } }
        close(); toast(ct(live ? 'pub_done' : 'pub_ok'));
        GAL.tab = live ? 'all' : 'mine';
        if (S.view === 'gal') loadGallery(); else go('gal');
      } catch (e) { $('[data-y]', m).disabled = false; toast(ct('pub_fail')); }
    };
  });
}
