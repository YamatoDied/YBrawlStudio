// YBrawl Studio: "Overlays from players". Accounts and the gallery live in the owner's Firebase project
// (Auth with email + password, Firestore). Everyone can browse approved overlays without an account;
// publishing needs an account; nothing is shown to others until the owner (ADMIN email) approves it.
// The web config below is not a secret: Firestore security rules decide who may read and write.
const FIREBASE = {
  apiKey: '',
  projectId: '',
  admin: '' // the owner's email: only this account can approve or remove overlays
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
const isAdmin = () => { const a = acc(); return !!(a && FIREBASE.admin && a.email && a.email.toLowerCase() === FIREBASE.admin.toLowerCase()); };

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
let GAL = { list: null, mine: null, pending: null, err: false };
async function loadGallery() {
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
  const acts = kind === 'pub' ? '<button class="btn primary small main" data-g="add">' + IC('plus') + ct('gal_add') + '</button>'
    : kind === 'adm' ? '<button class="btn primary small main" data-g="ok">' + IC('check') + ct('adm_ok') + '</button><button class="btn danger small" data-g="del">' + IC('trash') + '</button>'
      : '<span class="tag">' + ct(g.approved ? 'st_ok' : 'st_wait') + '</span><button class="btn small" data-g="del">' + IC('trash') + ct('del') + '</button>';
  return '<div class="ocard gcard" data-gid="' + esc(g.id) + '"><div class="thumb checker"></div><div class="info"><div class="title"><b title="' + esc(g.name) + '">' + esc(g.name) + '</b>' +
    '<span class="tag">' + g.layout.w + '×' + g.layout.h + '</span></div><div class="hint" style="margin:-4px 0 8px">' + esc(ct('gal_by', { a: g.author })) + '</div><div class="acts2">' + acts + '</div></div></div>';
}
function renderCommunity(loaded) {
  const main = $('#main'), a = acc();
  if (!galOn()) { main.innerHTML = '<div class="page"><div class="page-inner"><div class="phead"><h1>' + ct('gal_title') + '</h1></div><p class="sub">' + ct('gal_off') + '</p></div></div>'; return; }
  if (!loaded) { GAL.list = GAL.list || null; loadGallery(); }
  const sec = (title, list, kind, empty) => '<section class="osec"><div class="osec-h"><h2>' + title + '</h2><div class="bar"></div></div>' +
    (list && list.length ? '<div class="grid">' + list.map(g => galCard(g, kind)).join('') + '</div>' : '<p class="hint">' + empty + '</p>') + '</section>';
  const accBox = a ? '<div class="row"><span>' + esc(ct('acc_hi', { n: a.nick })) + '</span><button class="btn primary small" id="gPub">' + IC('upload') + ct('pub') + '</button><button class="btn small" id="gOut">' + ct('acc_out') + '</button></div>'
    : '<p class="hint" style="margin-top:0">' + ct('acc_need') + '</p><div class="row"><button class="btn primary small" id="gIn">' + ct('acc_in') + '</button><button class="btn small" id="gUp">' + ct('acc_up') + '</button></div>';
  main.innerHTML = '<div class="page"><div class="page-inner"><div class="phead"><h1 class="grow">' + ct('gal_title') + '</h1><button class="btn" id="gRe">' + IC('refresh') + '</button></div>' +
    '<p class="sub" style="margin-top:-10px">' + ct('gal_sub') + '</p><div class="card" style="margin-bottom:18px"><h2>' + IC('user') + ' ' + ct('acc') + '</h2>' + accBox + '</div>' +
    (GAL.err ? '<p class="hint">' + ct('gal_err') + '</p>' : '') +
    (GAL.pending ? sec(ct('adm'), GAL.pending, 'adm', ct('adm_none')) : '') +
    sec(ct('gal_title'), GAL.list, 'pub', GAL.list ? ct('gal_empty') : '…') +
    (GAL.mine && GAL.mine.length ? sec(ct('mine'), GAL.mine, 'mine', '') : '') + '</div></div>';
  const all = [].concat(GAL.list || [], GAL.mine || [], GAL.pending || []), find = id => all.find(g => g.id === id);
  const d = BOR.demoData();
  $$('.gcard', main).forEach(c => { const g = find(c.dataset.gid); if (g) requestAnimationFrame(() => thumb(c.querySelector('.thumb'), g.layout, d)); });
  $$('[data-g]', main).forEach(b => b.onclick = () => galAction(b.dataset.g, find(b.closest('.gcard').dataset.gid)));
  $('#gRe').onclick = () => loadGallery();
  if ($('#gIn')) $('#gIn').onclick = () => accDialog(false);
  if ($('#gUp')) $('#gUp').onclick = () => accDialog(true);
  if ($('#gOut')) $('#gOut').onclick = () => { setAcc(null); GAL.mine = GAL.pending = null; renderCommunity(true); };
  if ($('#gPub')) $('#gPub').onclick = () => publishDialog();
}
async function galAction(act, g) {
  if (!g) return;
  if (act === 'add') {
    const o = JSON.parse(JSON.stringify(g.layout));
    o.id = uid(); o.template = false; o.group = ''; delete o.preset; delete o.archived; o.name = freeName(String(g.name).slice(0, 60));
    o.els.forEach(e => { e.id = String(e.id).replace(/[^\w-]/g, '').slice(0, 30) || uid('e'); });
    await putNow(o); S.overlays.push(o); toast(ct('gal_added')); return;
  }
  if (act === 'ok') { try { await docCall('PATCH', '/overlays/' + g.id + '?updateMask.fieldPaths=approved', { fields: { approved: { booleanValue: true } } }); toast(ct('adm_done')); } catch (e) { toast(ct('pub_fail')); } return loadGallery(); }
  if (act === 'del') confirmBox(ct('del_q'), ct('del'), async () => { try { await docCall('DELETE', '/overlays/' + g.id); } catch (e) { toast(ct('pub_fail')); } loadGallery(); });
}
function accDialog(up) {
  modal('<h2>' + ct(up ? 'acc_up' : 'acc_in') + '</h2>' + (up ? '<div class="field"><label>' + ct('acc_nick') + '</label><input class="input" id="aNick" maxlength="24"></div>' : '') +
    '<div class="field"><label>' + ct('acc_mail') + '</label><input class="input" id="aMail" type="email"></div><div class="field"><label>' + ct('acc_pass') + '</label><input class="input" id="aPass" type="password"></div>' +
    '<p class="hint" id="aErr"></p><div class="row" style="justify-content:flex-end"><button class="btn" data-x>' + t('cancel') + '</button><button class="btn primary" data-y>' + ct(up ? 'acc_up' : 'acc_in') + '</button></div>',
  (m, close) => {
    $('[data-x]', m).onclick = close;
    $('[data-y]', m).onclick = async () => {
      const mail = $('#aMail', m).value.trim(), pass = $('#aPass', m).value, nick = up ? $('#aNick', m).value.trim().slice(0, 24) : '';
      try {
        let j = await authCall(up ? 'signUp' : 'signInWithPassword', { email: mail, password: pass, returnSecureToken: true });
        if (up) {
          j = Object.assign(j, await authCall('update', { idToken: j.idToken, displayName: nick || mail.split('@')[0], returnSecureToken: true }));
          authCall('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: j.idToken }).catch(() => {});
          toast(ct('acc_verify'));
        }
        keep(j, up ? nick : '');
        close(); loadGallery(); renderCommunity(true);
      } catch (e) {
        const c = e.message || '';
        $('#aErr', m).textContent = /EXISTS/.test(c) ? ct('acc_taken') : /WEAK/.test(c) ? ct('acc_weak') : ct('acc_bad');
      }
    };
  });
}
function publishDialog(pre) {
  const list = overlays().filter(o => !o.archived && !o.template);
  if (!acc()) return accDialog(false);
  modal('<h2>' + ct('pub_t') + '</h2><div class="field"><label>' + ct('pub_pick') + '</label><select class="input" id="pPick">' +
    list.map(o => '<option value="' + esc(o.id) + '"' + (pre && pre.id === o.id ? ' selected' : '') + '>' + esc(o.name) + '</option>').join('') + '</select></div>' +
    '<div class="field"><label>' + ct('pub_name') + '</label><input class="input" id="pName" maxlength="40"></div>' +
    '<div class="row" style="justify-content:flex-end"><button class="btn" data-x>' + t('cancel') + '</button><button class="btn primary" data-y>' + ct('pub_go') + '</button></div>',
  (m, close) => {
    const nm = () => { const o = byId($('#pPick', m).value); $('#pName', m).value = o ? o.name.slice(0, 40) : ''; };
    $('#pPick', m).onchange = nm; nm();
    $('[data-x]', m).onclick = close;
    $('[data-y]', m).onclick = async () => {
      const o = byId($('#pPick', m).value), a = acc(); if (!o || !a) return;
      const lay = { w: o.w, h: o.h, els: o.els, lang: o.lang, scale: o.scale };
      try {
        await docCall('POST', '/overlays', { fields: {
          name: { stringValue: ($('#pName', m).value.trim() || o.name).slice(0, 40) }, author: { stringValue: a.nick.slice(0, 24) }, uid: { stringValue: a.uid },
          approved: { booleanValue: false }, created: { integerValue: String(Date.now()) }, layout: { stringValue: JSON.stringify(lay) } } });
        close(); toast(ct('pub_ok')); loadGallery();
      } catch (e) { toast(ct('pub_fail')); }
    };
  });
}
