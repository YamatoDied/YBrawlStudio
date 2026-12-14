/* YBrawl Studio: the app's screens (overlays, workshop, settings). */
'use strict';

// ===================== words =====================
const L = {
  uk: {
    g_player: 'Гравець', conn_t: 'Підключення', g_profile: 'Профіль', more: 'Ще', copy_obs: 'Для OBS',
    copy_obs_t: 'Скопіювати посилання для OBS', copied_obs: 'Посилання скопійовано, встав його в OBS',
    add_hint: 'Тисни, щоб додати на полотно', empty_canvas: 'Полотно порожнє. Додай щось зі списку «Додати» зліва',
    keys_t: 'Клавіші', import_t: 'Відкрити оверлей з файлу .json', privacy: 'Ключ і тег зберігаються на цьому комп’ютері. Ключ надсилається тільки грі, а з увімкненим посередником — через RoyaleAPI.',
    nav_home: 'Оверлеї', nav_ws: 'Майстерня', nav_set: 'Налаштування', nav_gal: 'Від гравців', publish: 'Опублікувати', pill_t: 'натисни, щоб відкрити налаштування',
    hero_load: 'Завантажую твій профіль з Brawl Stars…', hero_load_sub: 'Це займає кілька секунд, потім цифри з’являться тут і в OBS самі.', st_nokey: 'Додай ключ у налаштуваннях', st_notag: 'Вкажи свій тег гравця', st_loading: 'Завантажую дані…',
    st_ok: 'Дані оновлено о {t}', st_badkey: 'Ключ не підходить', st_notfound: 'Гравця з таким тегом не знайдено',
    st_maintenance: 'Сервери гри на обслуговуванні', st_ratelimit: 'Забагато запитів, чекаю', st_network: 'Немає зв’язку з сервером',
    st_error: 'Помилка на боці гри',
    st_long_badkey: 'Ключ не підходить. Перевір, що в ключі вказаний IP 45.79.218.79 (або твій IP, якщо вимкнув посередника) і що вставлений увесь ключ.',
    home_title: 'Твої оверлеї', home_sub: 'Кожен оверлей має своє посилання для OBS. Зміни в майстерні з’являються на стрімі за 2 секунди.',
    sec_mine: 'Мої оверлеї', sec_mine_hint: 'Ті, що ти створив сам або імпортував.', create_own: 'Створи свій оверлей', create_own_sub: 'Порожнє полотно в майстерні',
    jump: 'Перейти до:', look: 'Вигляд', look_hint: 'Інший вигляд цього ж оверлею. Посилання для OBS не зміниться. Можна скасувати (Ctrl+Z).',
    t_icon: 'Значок', ic_shape: 'Малюнок', ic_trophy: 'Кубок', ic_xp: 'Досвід (XP)', ic_star: 'Зірка', ic_crown: 'Корона', ic_bolt: 'Блискавка', ic_clock: 'Годинник', ic_medal: 'Медаль', ic_skull: 'Череп', ic_heart: 'Серце', ic_sword: 'Меч',
    order: 'Порядок', ord_new: 'Нові зліва', ord_old: 'Нові справа', m_trophies: 'Трофейні', src_trophies: 'До наступної тисячі трофеїв',
    welcome_t: 'Почни тут', welcome_1: 'Отримай безкоштовний ключ на сайті Brawl Stars для розробників (5 хвилин, один раз).',
    welcome_2: 'Встав ключ і свій тег у налаштуваннях.', welcome_3: 'Скопіюй посилання оверлею і додай його в OBS як «Браузер».',
    welcome_btn: 'Відкрити налаштування', welcome_demo: 'Поки ключа немає, оверлеї показують вигадані цифри.',
    s_elo: 'ело', s_change: 'за сесію', s_games: 'матчів за сесію', s_wl: 'перемог / поразок', s_today: 'матчів сьогодні', s_time: 'у матчах сьогодні',
    s_total: 'матчів з {d}', s_ttime: 'у матчах з {d}',
    newstream: 'Почати нову сесію', newstream_hint: 'Обнуляє лічильники «за сесію». Нова сесія починається сама, якщо програма не працювала 8 годин.',
    upd_check: 'Перевірити оновлення', upd_checking: 'Перевіряю…', upd_new: 'Є нова версія {v}', upd_go: 'Оновити', upd_none: 'У тебе найновіша версія',
    upd_err: 'Не вдалося перевірити, спробуй пізніше', upd_loading: 'Завантажую оновлення…', upd_restart: 'Готово, програма перезапускається…',
    err: 'Щось пішло не так', upd_fail: 'Не вдалося оновити. Можна завантажити архів з GitHub вручну.',
    newstream_ok: 'Нову сесію почато', missed: 'Програма була закрита довше, ніж гра пам’ятає (25 останніх боїв), тож частина матчів цієї сесії не порахована.', demo_badge: 'ДЕМО',
    new_overlay: 'Новий оверлей', import: 'Імпорт з файлу', edit: 'Редагувати', copy: 'Копіювати', copied: 'Посилання скопійовано',
    dup: 'Дублювати', export: 'Експорт у файл', del: 'Видалити', as_tpl: 'Зберегти як мій шаблон', tpl_saved: 'Шаблон збережено',
    tpls_built: 'Готові шаблони', tpls_built_hint: 'Завжди тут, їх не можна видалити. Створи з шаблону свій оверлей, а сам шаблон не зміниться.',
    reset_tpl: 'Повернути як у шаблоні', reset_tpl_q: 'Повернути «{n}» до вигляду шаблону «{p}»?', reset_tpl_t: 'Твої зміни в цьому оверлеї зникнуть. Назва, якість і посилання для OBS залишаться.',
    reset_tpl_yes: 'Повернути', reset_tpl_ok: 'Повернуто як у шаблоні', reset_tpl_ws: 'Повернуто як у шаблоні. Скасувати можна кнопкою «Назад».',
    reset_all: 'Скинути всі пресети', reset_all_hint: 'Повертає кожен оверлей, створений із готового шаблону, до початкового вигляду. Посилання для OBS не міняються.',
    reset_all_q: 'Скинути всі пресети?', reset_all_t: 'Ці оверлеї повернуться до вигляду свого шаблону:', reset_all_keep: 'Назви, якість і посилання для OBS залишаться. Інші твої оверлеї не зміняться. Скасувати це не можна.',
    reset_all_none: 'Немає оверлеїв, створених із готових шаблонів. Створи їх із шаблонів у вкладці «Оверлеї».', reset_all_yes: 'Скинути', reset_all_ok: 'Пресети скинуто: {n}',
    my_tpls: 'Мої шаблони', tpl_hint: 'Твої збережені заготовки. З них можна створити новий оверлей.', use_tpl: 'Створити з шаблону',
    del_q: 'Видалити «{n}»? Це не можна скасувати.', yes_del: 'Так, видалити', cancel: 'Скасувати', ok: 'Гаразд',
    pick_preset: 'Обери основу', pick_sub: 'Усе в будь-якому оверлеї можна змінити в майстерні.', name: 'Назва', create: 'Створити',
    builtin: 'Готові', mine: 'Мої шаблони',
    import_bad: 'Цей файл не схожий на оверлей', imported: 'Оверлей імпортовано',
    set_title: 'Налаштування', set_sub: 'Ключ і тег зберігаються на цьому комп’ютері. Ключ надсилається тільки грі, а з увімкненим посередником — через RoyaleAPI.',
    conn: 'Підключення до Brawl Stars', key: 'Ключ API', key_saved: 'Ключ збережено (закінчується на …{h})', key_ph: 'Встав сюди весь ключ (починається з eyJ)',
    key_new: 'Щоб замінити, встав новий ключ', tag: 'Тег гравця', tag_ph: 'наприклад #2Q0PLY8', save_check: 'Зберегти й перевірити',
    reset_p: 'Скинути дані профілю', reset_p_hint: 'Стирає тег, ключ, рік акаунту, лічильник матчів і історію Ело. Оверлеї й пресети залишаються.',
    reset_p_q: 'Скинути дані профілю?', reset_p_what: 'Буде стерто:', reset_p_l1: 'тег гравця і ключ', reset_p_l2: 'рік акаунту',
    reset_p_l3: 'лічильник матчів і сесії', reset_p_l4: 'історія матчів і Ело за катки', reset_p_keep: 'Оверлеї, пресети, архів, мова й інші налаштування залишаться як є. Скасувати це не можна.',
    reset_p_yes: 'Скинути', reset_p_ok: 'Дані профілю скинуто',
    remove_key: 'Видалити ключ', saved: 'Збережено', checking: 'Перевіряю…',
    guide: 'Як отримати ключ (один раз)', g1: 'Відкрий developer.brawlstars.com, натисни Register, підтверди пошту й увійди.',
    g2: 'Справа вгорі твоє ім’я → My Account → Create New Key.', g3: 'Key Name і Description: overlay. Allowed IP Addresses: 45.79.218.79 (це посередник RoyaleAPI, свій IP шукати не треба). Create Key.',
    g4: 'Відкрий ключ, скопіюй увесь довгий Token і встав його вище.', open_site: 'Відкрити сайт',
    adv: 'Додатково', proxy: 'Через посередника RoyaleAPI', proxy_hint: 'Увімкнено: у ключі IP 45.79.218.79, і він працює, навіть коли твій IP міняється. Вимкнено: у ключі твій власний IP.',
    interval: 'Оновлювати кожні', sec: 'секунд', port: 'Порт', port_hint: 'Міняй, тільки якщо порт зайнятий. Потім перезапусти програму й онови посилання в OBS.',
    lang_t: 'Мова програми', obs_t: 'Як додати оверлей в OBS',
    obs1: 'На вкладці «Оверлеї» натисни «Для OBS» під потрібним оверлеєм.', obs2: 'В OBS: Джерела → + → Браузер → назва → OK.',
    obs3: 'Встав посилання в поле URL. Ширину й висоту вкажи як у оверлея (написано на картці). OK.',
    obs4: 'Програма має бути відкрита, поки стрімиш (можна згорнути).',
    about: 'Про програму', about_line: 'Студія оверлеїв для стрімів Brawl Stars. Неофіційна програма, не пов’язана із Supercell.', fan: 'This material is unofficial and is not endorsed by Supercell. For more information see Supercell\'s Fan Content Policy: www.supercell.com/fan-content-policy.',
    fan_hint: 'За правилами Supercell цей текст варто додати в опис каналу.',
    hours_q: 'Чому немає загального часу в грі?', hours_a: 'Гра не віддає загальний час і показує лише останні ~25 матчів. Тому програма сама записує кожен матч, поки працює, і рахує матчі й час у матчах від моменту, коли почала облік.',
    // workshop
    ws_none: 'Ще немає оверлеїв', add: 'Додати', layers: 'Шари', props: 'Властивості', overlay: 'Оверлей',
    t_panel: 'Панель', t_text: 'Текст', t_chip: 'Плашка', t_rankIcon: 'Іконка рангу', t_bar: 'Смуга', t_games: 'Останні ігри',
    t_fire: 'Перемоги 2:0', t_stats: 'Інфо профілю', t_brawlers: 'Бійці й кубки', t_brawler: 'Боєць', t_avatar: 'Аватар', t_image: 'Картинка', t_rankup: 'Новий ранг',
    zoom_fit: 'Вмістити', bg: 'Фон', bg_checker: 'Прозорий', bg_dark: 'Темний', bg_light: 'Світлий', bg_green: 'Зелений', bg_game: 'Гра',
    grid: 'Сітка', snap: 'Прилипання', demo: 'Демо', live: 'Живі', undo: 'Скасувати (Ctrl+Z)', redo: 'Повторити (Ctrl+Y)',
    saving: 'Зберігаю…', all_saved: 'Усе збережено', nolive: 'Живих даних ще немає, показую демо',
    g_pos: 'Розмір і місце', g_look: 'Вигляд', g_text: 'Текст', g_fx: 'Ефекти', g_anim: 'Анімація', g_data: 'Дані',
    rot: 'Поворот', opacity: 'Прозорість', align_canvas: 'Вирівняти', front: 'Наперед', back: 'Назад', to_front: 'На самий верх', to_back: 'На самий низ',
    dup_el: 'Копія', del_el: 'Видалити', lock: 'Закріпити', hide: 'Сховати',
    style: 'Стиль', st_game: 'Ігровий', st_glass: 'Скло', st_solid: 'Заливка', st_outline: 'Контур',
    color: 'Колір', color2: 'Другий колір', inner: 'Колір усередині', inner2: 'Внизу', radius: 'Заокруглення', border: 'Рамка', glass_op: 'Щільність',
    stripes: 'Смужки', glow: 'Світіння', shadow: 'Тінь', content: 'Текст', font: 'Шрифт', size: 'Розмір', weight: 'Товщина',
    gradient: 'Градієнт', align: 'Вирівнювання', outline: 'Обведення', outline_c: 'Колір обведення', glow_c: 'Колір світіння',
    upper: 'ВЕЛИКІ ЛІТЕРИ', italic: 'Курсив', spacing: 'Між літерами', fit: 'Зменшувати, якщо не влазить',
    tokens: 'Дані (клацни, щоб вставити):', tone: 'Колір фону', tone_plain: 'Свій', tone_change: 'Зелений/червоний',
    change_of: 'Зміна чого', elo: 'Ело', trophies: 'Трофеї', hide_zero: 'Ховати, коли 0', bgc: 'Фон',
    which: 'Який ранг', w_current: 'Мій', w_next: 'Наступний', w_best: 'Рекорд', dim: 'Блідий',
    source: 'Показує', src_rank: 'До наступного рангу', src_goal: 'До цілі', goal_of: 'Ціль по', goal_from: 'Від', goal_to: 'Ціль',
    goal_text: 'Текст цілі', done_text: 'Коли досягнуто', max_text: 'На макс. рангу', show_text: 'Текст на смузі', text_color: 'Колір тексту',
    track: 'Колір доріжки', sweep: 'Відблиск', count: 'Скільки ігор', mode: 'Які ігри', m_ranked: 'Рейтингові', m_all: 'Усі',
    label: 'Підпис', show_label: 'Показувати підпис', gap: 'Відстань', letters: 'Літери W/L',
    b_style: 'Картинка', b_borderless: 'Без рамки', b_portrait: 'Портрет', fit_m: 'Вписати', fit_contain: 'Цілком', fit_cover: 'Заповнити',
    frame: 'Рамка', frame_w: 'Товщина рамки', none: 'Немає', src: 'Картинка', pick_file: 'Обрати файл…', url_ph: 'або посилання https://…',
    img_big: 'Картинка завелика (до 4 МБ)', title: 'Напис', preview: 'Показати', rankup_hint: 'Святкування з’являється на 4 секунди, коли ранг зростає.',
    fx: 'Тінь/світіння', fx_none: 'Немає', fx_soft: 'М’яка тінь', fx_hard: 'Чітка тінь', fx_glow: 'Світіння', fx_c: 'Колір світіння', fx_s: 'Сила світіння',
    bright: 'Яскравість', sat: 'Насиченість', hue: 'Відтінок', blur: 'Розмиття', blend: 'Змішування', flip: 'Віддзеркалити',
    anim_in: 'Поява', a_none: 'Без', a_pop: 'Вистрибує', a_fade: 'Проявляється', a_slideUp: 'Знизу', a_slideLeft: 'Зліва', a_zoom: 'Збільшується',
    delay: 'Затримка', loop: 'Постійно', l_none: 'Нічого', l_bob: 'Похитування', l_pulse: 'Пульс', l_float: 'Плавання',
    ov_name: 'Назва', ov_size: 'Розмір', ov_lang: 'Мова написів', ov_demo: 'Показувати демо в OBS, поки немає даних',
    obs_link: 'Посилання для OBS', ov_hint: 'Клацни елемент на полотні, щоб змінити його. Тягни, щоб перемістити, кутики, щоб змінити розмір.',
    keys: 'Клавіші: стрілки рухають (Shift — на 10), Delete видаляє, Ctrl+D копія, Ctrl+C/V копіювати й вставити, Ctrl+Z скасувати.',
    rename: 'Подвійний клік, щоб перейменувати', rank_c: 'Ранг', rank_c2: 'Ранг темн.', rank_cs: 'Ранг світл.',
    tpl_name: 'Назва шаблону', open_ws: 'Відкрити в майстерні',
    fire_on: 'Підсвітка перемог 2:0', fire_size: 'Розмір', fire_c: 'Колір підсвітки', fire_c2: 'Низ вогника', score_on: 'Рахунок раундів (2:1)', live_on: 'Показувати матч, що йде зараз',
    fire_show: 'Коли видно', fs_last: 'Після перемоги 2:0', fs_count: 'Скільки за сесію', show_zero: 'Показувати, коли 0',
    items: 'Що показувати', items_hint: 'Вимкнене зникає, решта займає місце. Стрілками змінюй порядок, у полі можна змінити підпис.',
    st_cards: 'Картки', st_inline: 'Один рядок', cols: 'Стовпців', auto: 'Авто', icons: 'Значки', labels: 'Підписи', label_size: 'Розмір підписів',
    label_color: 'Колір підписів', hide_empty: 'Ховати те, чого немає', card: 'Картка під кожним', card_c: 'Колір картки', card_b: 'Рамка картки', sep: 'Розділювач',
    inline_labels: 'Підписи в рядку', text_left: 'Текст зліва', br_src: 'Які бійці', br_recent: 'З останніх матчів', br_top: 'Найбільше кубків',
    br_layout: 'Вигляд', bl_cols: 'Стовпці', bl_tiles: 'Плитки', bl_rows: 'Список', show_max: 'Рекорд кубків', show_power: 'Сила бійця', rec_text: 'Текст рекорду',
    year: 'Рік створення акаунту', year_hint: 'Гра не каже, коли створено акаунт. Впиши рік один раз, і його можна показати в оверлеї.',
    fire_hint: 'Рейтинговий матч іде до двох перемог. Перемога 2:0 дає бонус до ело, і тоді тут світиться напис 2:0.'
  },
  en: {
    g_player: 'Player', conn_t: 'Connection', g_profile: 'Profile', more: 'More', copy_obs: 'For OBS',
    copy_obs_t: 'Copy the link for OBS', copied_obs: 'Link copied, paste it into OBS',
    add_hint: 'Click to add it to the canvas', empty_canvas: 'The canvas is empty. Add something from the “Add” list on the left',
    keys_t: 'Keys', import_t: 'Open an overlay from a .json file', privacy: 'Your key and tag are stored on this computer. The key is sent only to the game, or through RoyaleAPI when the proxy is on.',
    nav_home: 'Overlays', nav_ws: 'Workshop', nav_set: 'Settings', nav_gal: 'From players', publish: 'Publish', pill_t: 'click to open Settings',
    hero_load: 'Loading your profile from Brawl Stars…', hero_load_sub: 'This takes a few seconds, then the numbers show up here and in OBS by themselves.', st_nokey: 'Add your key in Settings', st_notag: 'Enter your player tag', st_loading: 'Loading data…',
    st_ok: 'Updated at {t}', st_badkey: 'The key doesn’t work', st_notfound: 'No player with this tag',
    st_maintenance: 'Game servers are under maintenance', st_ratelimit: 'Too many requests, waiting', st_network: 'Can’t reach the server',
    st_error: 'Error on the game’s side',
    st_long_badkey: 'The key doesn’t work. Check that the key lists IP 45.79.218.79 (or your own IP if the proxy is off) and that the whole key was pasted.',
    home_title: 'Your overlays', home_sub: 'Each overlay has its own OBS link. Workshop changes show on stream within 2 seconds.',
    sec_mine: 'My overlays', sec_mine_hint: 'The ones you made yourself or imported.', create_own: 'Create your own overlay', create_own_sub: 'An empty canvas in the workshop',
    jump: 'Go to:', look: 'Look', look_hint: 'Another look of the same overlay. The OBS link stays the same. You can undo it (Ctrl+Z).',
    t_icon: 'Icon', ic_shape: 'Picture', ic_trophy: 'Trophy', ic_xp: 'Experience (XP)', ic_star: 'Star', ic_crown: 'Crown', ic_bolt: 'Bolt', ic_clock: 'Clock', ic_medal: 'Medal', ic_skull: 'Skull', ic_heart: 'Heart', ic_sword: 'Sword',
    order: 'Order', ord_new: 'Newest on the left', ord_old: 'Newest on the right', m_trophies: 'Trophy games', src_trophies: 'To the next 1000 trophies',
    welcome_t: 'Start here', welcome_1: 'Get a free key on the Brawl Stars developer site (5 minutes, once).',
    welcome_2: 'Paste the key and your tag in Settings.', welcome_3: 'Copy an overlay’s link and add it to OBS as a “Browser” source.',
    welcome_btn: 'Open Settings', welcome_demo: 'Until there is a key, overlays show made-up numbers.',
    s_elo: 'Elo', s_change: 'this session', s_games: 'matches this session', s_wl: 'wins / losses', s_today: 'matches today', s_time: 'in matches today',
    s_total: 'matches since {d}', s_ttime: 'in matches since {d}',
    newstream: 'Start a new session', newstream_hint: 'Resets the “this session” counters. A new session also starts by itself if the app was closed for 8 hours.',
    upd_check: 'Check for updates', upd_checking: 'Checking…', upd_new: 'Version {v} is out', upd_go: 'Update', upd_none: 'You have the newest version',
    upd_err: 'Could not check, try later', upd_loading: 'Downloading the update…', upd_restart: 'Done, the app is restarting…',
    err: 'Something went wrong', upd_fail: 'Could not update. You can download the zip from GitHub by hand.',
    newstream_ok: 'New session started', missed: 'The app was closed longer than the game remembers (its last 25 battles), so some matches of this session are not counted.', demo_badge: 'DEMO',
    new_overlay: 'New overlay', import: 'Import from file', edit: 'Edit', copy: 'Copy', copied: 'Link copied',
    dup: 'Duplicate', export: 'Export to file', del: 'Delete', as_tpl: 'Save as my template', tpl_saved: 'Template saved',
    tpls_built: 'Ready-made templates', tpls_built_hint: 'Always here and can’t be deleted. Make your own overlay from one; the template itself stays as it is.',
    reset_tpl: 'Reset to template', reset_tpl_q: 'Reset “{n}” to the “{p}” template?', reset_tpl_t: 'Your changes to this overlay will be lost. The name, quality and OBS link stay.',
    reset_tpl_yes: 'Reset', reset_tpl_ok: 'Reset to the template', reset_tpl_ws: 'Reset to the template. Press Back to undo.',
    reset_all: 'Reset all presets', reset_all_hint: 'Puts every overlay made from a ready-made template back to its original look. OBS links don’t change.',
    reset_all_q: 'Reset all presets?', reset_all_t: 'These overlays go back to the look of their template:', reset_all_keep: 'Names, quality and OBS links stay. Your other overlays don’t change. This can’t be undone.',
    reset_all_none: 'No overlays were made from ready-made templates. Make one from a template in the Overlays tab.', reset_all_yes: 'Reset', reset_all_ok: 'Presets reset: {n}',
    my_tpls: 'My templates', tpl_hint: 'Your saved starting points. Make a new overlay from any of them.', use_tpl: 'Create from template',
    del_q: 'Delete “{n}”? This can’t be undone.', yes_del: 'Yes, delete', cancel: 'Cancel', ok: 'OK',
    pick_preset: 'Pick a starting point', pick_sub: 'Everything in any overlay can be changed in the workshop.', name: 'Name', create: 'Create',
    builtin: 'Ready-made', mine: 'My templates',
    import_bad: 'This file doesn’t look like an overlay', imported: 'Overlay imported',
    set_title: 'Settings', set_sub: 'Your key and tag are stored on this computer. The key is sent only to the game, or through RoyaleAPI when the proxy is on.',
    conn: 'Brawl Stars connection', key: 'API key', key_saved: 'Key saved (ends in …{h})', key_ph: 'Paste the whole key here (starts with eyJ)',
    key_new: 'Paste a new key to replace it', tag: 'Player tag', tag_ph: 'e.g. #2Q0PLY8', save_check: 'Save and check',
    reset_p: 'Reset profile data', reset_p_hint: 'Clears the tag, key, account year, match counter and Elo history. Overlays and presets stay.',
    reset_p_q: 'Reset profile data?', reset_p_what: 'This clears:', reset_p_l1: 'player tag and key', reset_p_l2: 'account year',
    reset_p_l3: 'match and session counter', reset_p_l4: 'match history and Elo per match', reset_p_keep: 'Overlays, presets, the archive, language and other settings stay as they are. This can’t be undone.',
    reset_p_yes: 'Reset', reset_p_ok: 'Profile data reset',
    remove_key: 'Remove key', saved: 'Saved', checking: 'Checking…',
    guide: 'How to get a key (once)', g1: 'Open developer.brawlstars.com, press Register, confirm your email and log in.',
    g2: 'Top right, your name → My Account → Create New Key.', g3: 'Key Name and Description: overlay. Allowed IP Addresses: 45.79.218.79 (the RoyaleAPI proxy, no need to find your own IP). Create Key.',
    g4: 'Open the key, copy the whole long Token and paste it above.', open_site: 'Open the site',
    adv: 'Advanced', proxy: 'Use the RoyaleAPI proxy', proxy_hint: 'On: the key lists IP 45.79.218.79 and keeps working when your IP changes. Off: the key lists your own IP.',
    interval: 'Update every', sec: 'seconds', port: 'Port', port_hint: 'Change only if the port is busy. Restart the app afterwards and update the links in OBS.',
    lang_t: 'App language', obs_t: 'How to add an overlay to OBS',
    obs1: 'On the Overlays tab press “For OBS” under the overlay.', obs2: 'In OBS: Sources → + → Browser → name → OK.',
    obs3: 'Paste the link into URL. Set width and height as the overlay’s (shown on its card). OK.',
    obs4: 'Keep the app open while you stream (minimised is fine).',
    about: 'About', about_line: 'An overlay studio for Brawl Stars streams. Unofficial, not affiliated with Supercell.', fan: 'This material is unofficial and is not endorsed by Supercell. For more information see Supercell\'s Fan Content Policy: www.supercell.com/fan-content-policy.',
    fan_hint: 'Supercell’s rules ask for this text in your channel description.',
    hours_q: 'Why no total play time?', hours_a: 'The game doesn’t share total play time and shows only the last ~25 matches. So the app records every match while it runs and counts matches and time in matches from when tracking began.',
    ws_none: 'No overlays yet', add: 'Add', layers: 'Layers', props: 'Properties', overlay: 'Overlay',
    t_panel: 'Panel', t_text: 'Text', t_chip: 'Chip', t_rankIcon: 'Rank icon', t_bar: 'Bar', t_games: 'Last games',
    t_fire: '2-0 wins', t_stats: 'Profile info', t_brawlers: 'Brawlers & trophies', t_brawler: 'Brawler', t_avatar: 'Avatar', t_image: 'Picture', t_rankup: 'New rank',
    zoom_fit: 'Fit', bg: 'Background', bg_checker: 'Transparent', bg_dark: 'Dark', bg_light: 'Light', bg_green: 'Green', bg_game: 'Game',
    grid: 'Grid', snap: 'Snap', demo: 'Demo', live: 'Live', undo: 'Undo (Ctrl+Z)', redo: 'Redo (Ctrl+Y)',
    saving: 'Saving…', all_saved: 'All saved', nolive: 'No live data yet, showing demo',
    g_pos: 'Size and position', g_look: 'Look', g_text: 'Text', g_fx: 'Effects', g_anim: 'Animation', g_data: 'Data',
    rot: 'Rotation', opacity: 'Opacity', align_canvas: 'Align', front: 'Forward', back: 'Backward', to_front: 'To the top', to_back: 'To the bottom',
    dup_el: 'Copy', del_el: 'Delete', lock: 'Lock', hide: 'Hide',
    style: 'Style', st_game: 'Game', st_glass: 'Glass', st_solid: 'Solid', st_outline: 'Outline',
    color: 'Colour', color2: 'Second colour', inner: 'Inside colour', inner2: 'Bottom', radius: 'Roundness', border: 'Border', glass_op: 'Density',
    stripes: 'Stripes', glow: 'Glow', shadow: 'Shadow', content: 'Text', font: 'Font', size: 'Size', weight: 'Weight',
    gradient: 'Gradient', align: 'Alignment', outline: 'Outline', outline_c: 'Outline colour', glow_c: 'Glow colour',
    upper: 'CAPITALS', italic: 'Italic', spacing: 'Letter spacing', fit: 'Shrink if it doesn’t fit',
    tokens: 'Data (click to insert):', tone: 'Background', tone_plain: 'Own', tone_change: 'Green/red',
    change_of: 'Change of', elo: 'Elo', trophies: 'Trophies', hide_zero: 'Hide at 0', bgc: 'Background',
    which: 'Which rank', w_current: 'Mine', w_next: 'Next', w_best: 'Best', dim: 'Faded',
    source: 'Shows', src_rank: 'To next rank', src_goal: 'To a goal', goal_of: 'Goal in', goal_from: 'From', goal_to: 'Goal',
    goal_text: 'Goal text', done_text: 'When reached', max_text: 'At max rank', show_text: 'Text on bar', text_color: 'Text colour',
    track: 'Track colour', sweep: 'Shine', count: 'How many games', mode: 'Which games', m_ranked: 'Ranked', m_all: 'All',
    label: 'Label', show_label: 'Show label', gap: 'Spacing', letters: 'W/L letters',
    b_style: 'Picture', b_borderless: 'Borderless', b_portrait: 'Portrait', fit_m: 'Fit', fit_contain: 'Whole', fit_cover: 'Fill',
    frame: 'Frame', frame_w: 'Frame width', none: 'None', src: 'Picture', pick_file: 'Choose a file…', url_ph: 'or a link https://…',
    img_big: 'Picture too big (4 MB max)', title: 'Title', preview: 'Preview', rankup_hint: 'The celebration shows for 4 seconds when your rank goes up.',
    fx: 'Shadow/glow', fx_none: 'None', fx_soft: 'Soft shadow', fx_hard: 'Hard shadow', fx_glow: 'Glow', fx_c: 'Glow colour', fx_s: 'Glow size',
    bright: 'Brightness', sat: 'Saturation', hue: 'Hue', blur: 'Blur', blend: 'Blending', flip: 'Mirror',
    anim_in: 'Entrance', a_none: 'None', a_pop: 'Pop', a_fade: 'Fade', a_slideUp: 'From below', a_slideLeft: 'From left', a_zoom: 'Zoom',
    delay: 'Delay', loop: 'Loop', l_none: 'Nothing', l_bob: 'Bob', l_pulse: 'Pulse', l_float: 'Float',
    ov_name: 'Name', ov_size: 'Size', ov_lang: 'Text language', ov_demo: 'Show demo in OBS until there is data',
    obs_link: 'OBS link', ov_hint: 'Click an element on the canvas to change it. Drag to move, drag corners to resize.',
    keys: 'Keys: arrows move (Shift = 10), Delete removes, Ctrl+D copy, Ctrl+C/V copy and paste, Ctrl+Z undo.',
    rename: 'Double-click to rename', rank_c: 'Rank', rank_c2: 'Rank dark', rank_cs: 'Rank light',
    tpl_name: 'Template name', open_ws: 'Open in workshop',
    fire_on: 'Glow on 2-0 wins', fire_size: 'Size', fire_c: 'Glow colour', fire_c2: 'Fire bottom', score_on: 'Round score (2-1)', score_size: 'Score size', live_on: 'Show the match being played',
    fire_show: 'When shown', fs_last: 'After a 2-0 win', fs_count: 'How many this session', show_zero: 'Show at 0',
    items: 'What to show', items_hint: 'Switched-off items disappear and the rest take the space. Arrows change the order; the field changes the label.',
    st_cards: 'Cards', st_inline: 'One line', cols: 'Columns', auto: 'Auto', icons: 'Icons', labels: 'Labels', label_size: 'Label size',
    label_color: 'Label colour', hide_empty: 'Hide what has no data', card: 'Card under each', card_c: 'Card colour', card_b: 'Card border', sep: 'Separator',
    inline_labels: 'Labels in the line', text_left: 'Text on the left', br_src: 'Which brawlers', br_recent: 'From recent matches', br_top: 'Most trophies',
    br_layout: 'Layout', bl_cols: 'Columns', bl_tiles: 'Tiles', bl_rows: 'List', show_max: 'Trophy record', show_power: 'Brawler power', rec_text: 'Record text',
    year: 'Year the account was made', year_hint: 'The game doesn’t say when an account was made. Type the year once to show it on an overlay.',
    fire_hint: 'A ranked match is played to two round wins. A 2-0 win gives bonus Elo, and the 2-0 label lights up.'
  }
};
// 1.2: new and changed words.
Object.assign(L.uk, {
  t_fame: 'Слава', sec_all: 'Твої оверлеї',
  arch: 'Архів', arch_hint: 'Старі готові оверлеї з версії 1.1, яких ти не змінював. Посилання для OBS у них досі працюють.',
  restore: 'Повернути', to_arch: 'В архів', restored: 'Повернуто до оверлеїв', archived_ok: 'Перенесено в архів',
  quality: 'Якість для OBS', q_hint: 'Більше пікселів — чіткіше на великому екрані. Вигляд той самий.', in_obs: 'В OBS вкажи ширину {w} і висоту {h}',
  obs3: 'Встав посилання в поле URL. Ширину й висоту вкажи як написано на картці оверлею. OK.',
  tab_el: 'Елементи', tab_bl: 'Блоки', from_ov: 'Взяти з іншого оверлею', from_ov_t: 'Обери оверлей: усе з нього додасться сюди однією групою.',
  bl_hint: 'Готові шматки. Додаються групою: тягни, щоб перемістити, кутики міняють розмір разом із вмістом.',
  grp: 'Група', grp_n: '{n} елем.', ungroup: 'Розгрупувати', sel_grp: 'Вибрати всю групу',
  grp_hint: 'Клік на полотні вибирає всю групу. Подвійний клік або Alt + клік вибирає один елемент.',
  in_grp: 'Частина групи', rank_ic: 'Іконка рангу', ri_none: 'Без', ri_cur: 'Мій', ri_best: 'Рекорд', ri_next: 'Наступний', ri_size: 'Розмір іконки',
  prestige: 'Престиж біля бійця', fame_hint: 'Значок твого рівня слави. Без даних показує зірку.',
  ov_hint: 'Клацни елемент, щоб змінити його. Тягни, щоб перемістити. Кутики змінюють розмір разом із вмістом, Shift + кутик — лише рамку.',
  keys: 'Стрілки рухають (Shift — на 10), Delete видаляє, Ctrl+D копія, Ctrl+C/V копіювати й вставити, Ctrl+Z скасувати.',
  order_t: 'Порядок', snap: 'Прилипання', ws_add: 'Додати',
  t_streak: 'Серія', streak_hint: 'Скільки перемог чи поразок поспіль (рейтинговий бій до 2 перемог рахується як одна катка). «8+» означає, що серія довша, ніж показує журнал боїв гри.',
  streak_min: 'Показувати від', streak_win: 'Серію перемог', streak_loss: 'Серію поразок', streak_wt: 'Свій текст перемог ({n} = число)', streak_lt: 'Свій текст поразок ({n} = число)',
  streak_wc: 'Колір перемог', streak_lc: 'Колір поразок',
  delta_on: 'Скільки ело дала катка', delta_size: 'Розмір числа', delta_hint: 'Під кожною каткою: +ело або −ело (у звичайних іграх кубки). Програма рахує це сама, поки запущена, тому для старих каток числа може не бути.'
});
Object.assign(L.en, {
  t_fame: 'Fame', sec_all: 'Your overlays',
  arch: 'Archive', arch_hint: 'Old ready-made overlays from version 1.1 that you never changed. Their OBS links still work.',
  restore: 'Restore', to_arch: 'Move to archive', restored: 'Back in your overlays', archived_ok: 'Moved to the archive',
  quality: 'Quality for OBS', q_hint: 'More pixels look sharper on a big screen. The look stays the same.', in_obs: 'In OBS set width {w} and height {h}',
  obs3: 'Paste the link into URL. Set width and height as shown on the overlay’s card. OK.',
  tab_el: 'Elements', tab_bl: 'Blocks', from_ov: 'Take from another overlay', from_ov_t: 'Pick an overlay: everything in it is added here as one group.',
  bl_hint: 'Ready-made pieces. They come in as a group: drag to move, corners resize it with its content.',
  grp: 'Group', grp_n: '{n} items', ungroup: 'Ungroup', sel_grp: 'Select the whole group',
  grp_hint: 'A click on the canvas selects the whole group. Double-click or Alt + click selects one element.',
  in_grp: 'Part of a group', rank_ic: 'Rank icon', ri_none: 'None', ri_cur: 'Mine', ri_best: 'Best', ri_next: 'Next', ri_size: 'Icon size',
  prestige: 'Prestige by the brawler', fame_hint: 'The badge of your fame tier. Shows a star without data.',
  ov_hint: 'Click an element to change it. Drag to move. Corners resize it with its content, Shift + corner resizes only the box.',
  keys: 'Arrows move (Shift = 10), Delete removes, Ctrl+D copy, Ctrl+C/V copy and paste, Ctrl+Z undo.',
  order_t: 'Order', snap: 'Snap', ws_add: 'Add',
  t_streak: 'Streak', streak_hint: 'Wins or losses in a row (a ranked best of 3 counts as one match). "8+" means the streak is longer than the game\'s battle log shows.',
  streak_min: 'Show from', streak_win: 'Win streaks', streak_loss: 'Loss streaks', streak_wt: 'Own win text ({n} = number)', streak_lt: 'Own loss text ({n} = number)',
  streak_wc: 'Win colour', streak_lc: 'Loss colour',
  delta_on: 'Elo each match gave', delta_size: 'Number size', delta_hint: 'Under each match: +Elo or −Elo (trophies for normal games). The app works it out while it runs, so older matches may have no number.'
});

// 1.3.1: simpler screens.
Object.assign(L.uk, {
  nav_home: 'Мої оверлеї', nav_gal: 'Галерея', sec_all: 'Мої оверлеї',
  home_sub: 'Натисни «Копіювати для OBS» і встав посилання в OBS як джерело «Браузер». Зміни з’являються на стрімі самі.',
  copy_obs: 'Копіювати для OBS', edit: 'Змінити', share: 'Поділитися', all_stats: 'Уся статистика',
  back_home: 'Мої оверлеї', undo_s: 'Скасувати', redo_s: 'Повторити', ws_tab_add: 'Додати', ws_tab_list: 'На оверлеї',
  list_hint: 'Усе, що є на оверлеї. Верхнє в списку лежить поверх інших. Перетягни, щоб змінити порядок.',
  add_hint2: 'Натисни, і це з’явиться на картинці. Потім перетягни мишкою куди треба.',
  cat_rank: 'Ранг і текст', cat_games: 'Матчі', cat_prof: 'Профіль і бійці', cat_deco: 'Прикраси',
  d_rankIcon: 'Значок твого рангу', d_bar: 'Скільки лишилось до цілі', d_text: 'Будь-який напис або твої цифри', d_chip: 'Напис на кольоровій плашці',
  d_games: 'Перемоги й поразки поспіль', d_streak: 'Скільки перемог підряд', d_fire: 'Лічильник перемог 2:0', d_stats: 'Кубки, перемоги, рівень',
  d_brawlers: 'Твої бійці та їхні кубки', d_brawler: 'Картинка одного бійця', d_avatar: 'Твій значок профілю', d_fame: 'Значок слави',
  d_panel: 'Фон-підкладка під усе', d_icon: 'Кубок, зірка, корона…', d_image: 'Своя картинка з комп’ютера', d_rankup: 'Святкування нового рангу',
  num_mine: 'Мої цифри', num_demo: 'Приклад', el_settings: 'Налаштування', more_look: 'Більше вигляду', more_text: 'Більше для тексту',
  pos_more: 'Розташування, розмір, порядок', other: 'Інші дії', click_tip: 'Клацни будь-що на картинці, щоб змінити. Тягни мишкою, щоб пересунути.',
  size_wh: 'Розмір (ширина × висота)', dup_btn: 'Копія', del_btn: 'Видалити',
  ins_data: 'Вставити свої дані', src_rank: 'До рангу', src_trophies: 'До тисячі трофеїв', src_goal: 'До цілі'
});
Object.assign(L.en, {
  nav_home: 'My overlays', nav_gal: 'Gallery', sec_all: 'My overlays',
  home_sub: 'Press “Copy for OBS” and paste the link into OBS as a “Browser” source. Changes show on stream by themselves.',
  copy_obs: 'Copy for OBS', edit: 'Edit', share: 'Share', all_stats: 'All stats',
  back_home: 'My overlays', undo_s: 'Undo', redo_s: 'Redo', ws_tab_add: 'Add', ws_tab_list: 'On the overlay',
  list_hint: 'Everything on the overlay. The top of the list lies above the rest. Drag to reorder.',
  add_hint2: 'Press and it appears on the picture. Then drag it where you want.',
  cat_rank: 'Rank and text', cat_games: 'Matches', cat_prof: 'Profile and brawlers', cat_deco: 'Decoration',
  d_rankIcon: 'Your rank badge', d_bar: 'How much is left to a goal', d_text: 'Any words or your numbers', d_chip: 'Words on a colour plate',
  d_games: 'Recent wins and losses', d_streak: 'Wins in a row', d_fire: '2-0 wins counter', d_stats: 'Trophies, wins, level',
  d_brawlers: 'Your brawlers and trophies', d_brawler: 'Picture of one brawler', d_avatar: 'Your profile icon', d_fame: 'Fame badge',
  d_panel: 'A backdrop under everything', d_icon: 'Trophy, star, crown…', d_image: 'Your own picture', d_rankup: 'New rank celebration',
  num_mine: 'My numbers', num_demo: 'Example', el_settings: 'Settings', more_look: 'More look options', more_text: 'More text options',
  pos_more: 'Position, size, order', other: 'Other actions', click_tip: 'Click anything on the picture to change it. Drag to move it.',
  size_wh: 'Size (width × height)', dup_btn: 'Copy', del_btn: 'Delete',
  ins_data: 'Insert your data', src_rank: 'To rank', src_trophies: 'To 1000 trophies', src_goal: 'To a goal'
});

// ===================== icons =====================
// Thin line icons drawn in code, so the app has one calm look and no emoji.
const IC = (() => {
  const P = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    gear: '<path d="M18.83 9.43 L21.56 9.86 L21.56 14.14 L18.83 14.57 L18.65 15.01 L20.27 17.25 L17.25 20.27 L15.01 18.65 L14.57 18.83 L14.14 21.56 L9.86 21.56 L9.43 18.83 L8.99 18.65 L6.75 20.27 L3.73 17.25 L5.35 15.01 L5.17 14.57 L2.44 14.14 L2.44 9.86 L5.17 9.43 L5.35 8.99 L3.73 6.75 L6.75 3.73 L8.99 5.35 L9.43 5.17 L9.86 2.44 L14.14 2.44 L14.57 5.17 L15.01 5.35 L17.25 3.73 L20.27 6.75 L18.65 8.99Z"/><circle cx="12" cy="12" r="2.8"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', check: '<path d="M5 12l5 5L20 7"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>', redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.8-4M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.8 4M20 20v-4h-4"/>',
    fit: '<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>',
    group: '<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 3"/><rect x="7" y="7" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/>',
    ungroup: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
    blocks: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3M16 7l3 3M14 9l2 2"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    play: '<path d="M7 4l13 8-13 8z"/>', magnet: '<path d="M6 3v8a6 6 0 0 0 12 0V3M6 8h4M14 8h4"/>',
    alL: '<path d="M4 4v16M8 8h10M8 16h6"/>', alC: '<path d="M12 4v16M6 8h12M8 16h8"/>', alR: '<path d="M20 4v16M6 8h10M10 16h6"/>',
    alT: '<path d="M4 4h16M8 8v10M16 8v6"/>', alM: '<path d="M4 12h16M8 6v12M16 8v8"/>', alB: '<path d="M4 20h16M8 6v10M16 10v6"/>',
    zTop: '<path d="M12 20V8M6 14l6-6 6 6M5 4h14"/>', zUp: '<path d="M12 19V5M6 11l6-6 6 6"/>', zDown: '<path d="M12 5v14M6 13l6 6 6-6"/>', zBottom: '<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>',
    // element types
    panel: '<rect x="3" y="5" width="18" height="14" rx="3"/>', text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
    chip: '<rect x="3" y="8" width="18" height="8" rx="4"/><path d="M7 12h6"/>',
    rankIcon: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M10 9v6M14 9v6"/>',
    icon: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
    bar: '<rect x="3" y="9" width="18" height="6" rx="3"/><path d="M5.5 12h8"/>',
    record: '<path d="M3 12l3 3 5-6M14 9l6 6M20 9l-6 6"/>',
    games: '<rect x="3" y="8" width="4" height="8" rx="1"/><rect x="10" y="8" width="4" height="8" rx="1"/><rect x="17" y="8" width="4" height="8" rx="1"/>',
    fire: '<path d="M12 21c4 0 7-2.7 7-6.5 0-3.5-2.5-5.5-3.5-8.5-1 2-2 3-3.5 3.5C12 7 11 4.5 9 3c.3 3.5-4 6-4 11.5C5 18.3 8 21 12 21z"/>',
    stats: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h6"/>',
    brawlers: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2 20a6 6 0 0 1 12 0M10 20a6 6 0 0 1 12 0"/>',
    brawler: '<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>',
    avatar: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="10" r="3"/><path d="M7 19a5 5 0 0 1 10 0"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
    rankup: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    fame: '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(-20 12 12)"/>',
    streak: '<path d="M4 17l5-5 4 4 7-8"/><path d="M15 8h5v5"/>',
    report: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5"/><circle cx="15.5" cy="16" r="2"/>',
    chart: '<path d="M4 4v16h16"/><path d="M7 15l4-5 3 3 5-6"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>', swords: '<path d="M4 4l9 9M4 4h4M4 4v4M20 4l-9 9M20 4h-4M20 4v4M7 17l-3 3M17 17l3 3M9 15l-2 2M15 15l2 2"/>',
    radar: '<path d="M12 3l8 6-3 10H7L4 9z"/><path d="M12 8l4 3-1.5 5h-5L8 11z"/>', trophy2: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM12 13v4M8 20h8"/>',
    friends: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    card: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8.5 16h7"/>', gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S9 8 12 8c3 0 6-.5 6-2.5S14 4 12 8"/>',
    left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  return name => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || P.panel) + '</svg>';
})();
// What can be added, grouped by what a streamer is looking for.
const CATS = [['cat_rank', ['rankIcon', 'bar', 'text', 'chip']], ['cat_games', ['record', 'games', 'streak', 'fire', 'report']],
  ['cat_prof', ['stats', 'brawlers', 'brawler', 'avatar', 'fame']], ['cat_deco', ['panel', 'icon', 'image', 'rankup']]];

// ===================== state =====================
const S = {
  lang: 'uk', view: 'home', server: null, overlays: [], data: null,
  cur: null, sel: null, zoom: 1, fitZoom: true, bg: 'checker', snap: true, demo: false, addTab: 'el', more: {}, archOpen: false,
  wsTab: 'add', moreStats: false, undo: [], redo: [], clip: null, dirty: new Set(), saveTimer: null, saving: false
};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const t = (k, vars) => { let s = (L[S.lang] && L[S.lang][k]) || L.uk[k] || k; for (const v in vars || {}) s = s.replace('{' + v + '}', vars[v]); return s; };
const uid = p => (p || 'o') + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const clone = o => JSON.parse(JSON.stringify(o));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ===================== server =====================
async function api(method, path, body) {
  const res = await fetch(path, { method, headers: { 'Content-Type': 'application/json', 'X-Studio': '1' }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!res.ok) throw new Error(method + ' ' + path + ' ' + res.status);
  return res.json();
}
async function loadState() { S.server = await api('GET', '/api/state'); S.lang = S.server.settings.lang === 'en' ? 'en' : 'uk'; }
async function loadData() { try { S.data = await api('GET', '/api/data'); } catch (e) { } }
async function loadOverlays() { S.overlays = await api('GET', '/api/overlays'); }
function obsLink(o) { return 'http://127.0.0.1:' + S.server.port + '/overlay/' + o.id; }
function live() { return S.data && S.data.player ? S.data : null; }
function previewData() { return !S.demo && live() ? live() : BOR.demoData(); }
function overlays() { return S.overlays.filter(o => !o.template); }
// The ready-made templates live in the app itself (presets.js), so they can never be lost or changed.
function builtins() { return PRESETS(S.lang).filter(p => p.group); }
function presetOf(o) { return o && !o.template && o.preset ? PRESETS(o.lang === 'en' ? 'en' : 'uk').find(p => p.group && p.key === o.preset) || null : null; }
function presetOverlays() { return S.overlays.filter(o => presetOf(o)); }
// Back to the template's look. Name, OBS link (id), quality, language and the demo switch stay.
function resetToPreset(o) { const p = presetOf(o); if (!p) return false; const L = clone(p.layout); o.w = L.w; o.h = L.h; o.els = L.els; o.group = p.group; return true; }
function templates() { return S.overlays.filter(o => o.template); }
function byId(id) { return S.overlays.find(o => o.id === id); }

function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200);
}
async function copyText(s, msg) {
  try { await navigator.clipboard.writeText(s); } catch (e) {
    const ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
  }
  toast(msg || t('copied'));
}
function openSite(url) { api('POST', '/api/open', { url }).catch(() => window.open(url, '_blank')); }

// Saving: each changed overlay is written 400 ms after the last change.
function markDirty(o) {
  o.updated = Date.now();
  S.dirty.add(o.id);
  clearTimeout(S.saveTimer);
  S.saveTimer = setTimeout(flush, 400);
  savedLabel();
}
async function flush() {
  const ids = Array.from(S.dirty); S.dirty.clear();
  S.saving = true; savedLabel();
  for (const id of ids) {
    const o = byId(id);
    if (o) { try { await api('PUT', '/api/overlays/' + encodeURIComponent(id), o); } catch (e) { S.dirty.add(id); } }
  }
  S.saving = false; savedLabel();
  if (S.dirty.size) { clearTimeout(S.saveTimer); S.saveTimer = setTimeout(flush, 2000); }
}
function savedLabel() {
  const el = $('#saved'); if (!el) return;
  const busy = S.saving || S.dirty.size > 0;
  el.textContent = busy ? t('saving') : t('all_saved');
  el.classList.toggle('busy', busy);
}
async function putNow(o) { o.updated = Date.now(); await api('PUT', '/api/overlays/' + encodeURIComponent(o.id), o); }

// ===================== modal =====================
function modal(html, onMount) {
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = '<div class="modal">' + html + '</div>';
  document.body.appendChild(bg);
  const close = () => bg.remove();
  bg.addEventListener('mousedown', e => { if (e.target === bg) close(); });
  bg.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  if (onMount) onMount(bg.firstChild, close);
  return close;
}
function confirmBox(text, yes, onYes) {
  modal('<h2>' + esc(text) + '</h2><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="btn" data-x>' + t('cancel') + '</button><button class="btn danger" data-y>' + esc(yes) + '</button></div>',
    (m, close) => { $('[data-x]', m).onclick = close; $('[data-y]', m).onclick = () => { close(); onYes(); }; $('[data-y]', m).focus(); });
}

// ===================== top bar =====================
function statusInfo() {
  const st = (S.data && S.data.status) || (S.server && S.server.status) || { state: 'loading' };
  const cls = st.state === 'ok' ? 'ok' : st.state === 'loading' ? '' : ['nokey', 'notag', 'ratelimit', 'maintenance'].includes(st.state) ? 'warn' : 'bad';
  let text = t('st_' + st.state, { t: st.last ? new Date(st.last).toLocaleTimeString(S.lang === 'en' ? 'en-US' : 'uk-UA', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '' });
  if (st.state !== 'ok' && st.last && new Date(st.last).getFullYear() > 2000) text += ' · ' + t('st_ok', { t: new Date(st.last).toLocaleTimeString(S.lang === 'en' ? 'en-US' : 'uk-UA', { hour: '2-digit', minute: '2-digit' }) });
  return { cls, text, state: st.state };
}
const TABS = [['home', 'nav_home', 'grid'], ['prof', 'nav_prof', 'user'], ['gal', 'nav_gal', 'globe'], ['set', 'nav_set', 'gear']];
function renderSide() {
  const s = statusInfo();
  return '<aside class="sidebar"><div class="brand" title="YBrawl Studio"><img class="mark" src="/studio/icon.png" alt=""><div class="bt"><b>YBRAWL</b><span>STUDIO</span></div></div>' +
    '<nav class="tabs">' + TABS.map(([v, k, i]) => '<button data-nav="' + v + '" class="' + (S.view === v ? 'on' : '') + '" title="' + t(k) + '"><span class="ti">' + IC(i) + '</span><span class="tl">' + t(k) + '</span></button>').join('') + '</nav>' +
    '<button class="btn primary big" id="newBtn" title="' + t('new_overlay') + '">' + IC('plus') + '<span class="tl">' + t('new_overlay') + '</span></button>' +
    '<div class="sfoot"><div class="pill ' + s.cls + '" id="pill" title="' + esc(s.text + ' · ' + t('pill_t')) + '"><span class="dot"></span><span class="pt">' + esc(s.text) + '</span></div>' +
    '<div class="langsw"><button data-lang="uk" class="' + (S.lang === 'uk' ? 'on' : '') + '" title="Українська">UA</button><button data-lang="en" class="' + (S.lang === 'en' ? 'on' : '') + '" title="English">EN</button></div>' +
    '<div class="ver">v' + esc(S.server ? S.server.version : '') + '</div></div></aside>';
}
function refreshPill() {
  const p = $('#pill'); if (!p) return;
  const s = statusInfo();
  p.className = 'pill ' + s.cls; p.title = s.text + ' · ' + t('pill_t'); p.lastChild.textContent = s.text;
}

// ===================== app frame =====================
function render() {
  document.documentElement.lang = S.lang === 'en' ? 'en' : 'uk';
  const app = $('#app');
  app.innerHTML = '<div class="shell">' + (S.view === 'ws' ? '' : renderSide()) + '<div id="main" class="main"></div></div>';
  $$('[data-nav]', app).forEach(b => b.onclick = () => go(b.dataset.nav));
  $$('[data-lang]', app).forEach(b => b.onclick = async () => {
    S.lang = b.dataset.lang; render();
    await api('POST', '/api/settings', { lang: S.lang }).catch(() => { });
  });
  if ($('#pill')) $('#pill').onclick = () => go('set');
  if ($('#newBtn')) $('#newBtn').onclick = () => newOverlayDialog();
  if (S.view === 'home') renderHome();
  else if (S.view === 'ws') renderWorkshop();
  else if (S.view === 'gal') renderCommunity();
  else if (S.view === 'prof') renderProfile();
  else renderSettings();
}
function go(view) { S.view = view; if (view !== 'ws') S.sel = null; render(); }

// ===================== thumbnails =====================
function thumb(box, layout, data) {
  let sc = box.querySelector('.scaler');
  if (!sc) { sc = document.createElement('div'); sc.className = 'scaler'; box.appendChild(sc); }
  const bw = box.clientWidth - 24, bh = box.clientHeight - 24;
  const k = Math.min(bw / layout.w, bh / layout.h, 1.4);
  sc.style.transform = 'scale(' + k + ') translate(-50%,-50%)';
  BOR.render(sc, layout, data, {});
}

// ===================== home =====================
function fmtDur(sec) {
  const m = Math.round((sec || 0) / 60), h = Math.floor(m / 60);
  return S.lang === 'en' ? (h ? h + 'h ' + (m % 60) + 'm' : m + 'm') : (h ? h + ' год ' + (m % 60) + ' хв' : m + ' хв');
}
// While the key and tag are set but the first answer from the game hasn't come yet, the card says so plainly
// instead of showing made-up numbers.
function heroLoading() {
  const st = statusInfo();
  return !S.demo && !live() && S.server && S.server.settings.keySet && S.server.settings.tag && st.state === 'loading';
}
function heroHtml() {
  if (heroLoading()) return '<div class="card hero loading" data-g="ranked" id="heroLoad"><div class="spin"></div><div><div class="nm">' + t('hero_load') + '</div>' +
    '<div class="muted">' + t('hero_load_sub') + '</div></div></div>';
  const d = previewData(), info = BOR.computeInfo(d, S.lang), p = d.player, st = d.stats || {};
  const loc = S.lang === 'en' ? 'en-US' : 'uk-UA';
  const since = st.since ? new Date(st.since).toLocaleDateString(loc, { day: 'numeric', month: 'short' }) : '';
  const ava = '<span class="letter">' + esc(Array.from(String(p.name || '?'))[0] || '?') + '</span>' +
    (!d.demo && p.icon && p.icon.id ? '<img alt="" src="' + BOR.CDN + 'profile-icons/regular/' + Number(p.icon.id) + '.png" onerror="this.remove()">' : '');
  const today = st.today || {}, total = st.total || {}, stream = st.stream || {};
  const stat = (v, l, c) => '<div class="stat"><b' + (c ? ' style="color:' + c + '"' : '') + '>' + esc(v) + '</b><span>' + esc(l) + '</span></div>';
  const elo = info.raw.eloChange > 0 ? 'var(--green)' : info.raw.eloChange < 0 ? 'var(--red)' : '';
  return '<div class="card hero" data-g="ranked"><div class="me grow"><div class="ava"><div class="pic">' + ava + '</div></div><div><div class="nm">' + esc(p.name) +
    (d.demo ? ' <span class="tag" style="vertical-align:middle">' + t('demo_badge') + '</span>' : '') + '</div>' +
    '<div class="muted">' + esc(info.tokens.rank) + ' · ' + esc(info.tokens.elo) + ' ' + t('s_elo') + ' · ' + t('trophies') + ' ' + esc(info.tokens.trophies) + '</div></div></div>' +
    '<div class="stats">' + stat(info.tokens.eloChange, t('s_elo') + ' ' + t('s_change'), elo) + stat((stream.wins || 0) + ' / ' + (stream.losses || 0), t('s_wl')) + stat(String(stream.games || 0), t('s_games')) + '</div>' +
    '<button class="btn" id="newStream" title="' + esc(t('newstream_hint')) + '">' + IC('refresh') + t('newstream') + '</button>' +
    '<details class="allstats" id="allStats"' + (S.moreStats ? ' open' : '') + '><summary>' + t('all_stats') + '</summary><div class="stats">' +
    stat(String(today.games || 0), t('s_today')) + stat(fmtDur(today.seconds), t('s_time')) +
    stat(String(total.games || 0), t('s_total', { d: since })) + stat(fmtDur(total.seconds), t('s_ttime', { d: since })) + '</div></details>' +
    (st.missed ? '<p class="hint" style="flex-basis:100%;color:#ffb21f;margin:0">' + esc(t('missed')) + '</p>' : '') + '</div>';
}
function welcomeHtml() {
  return '<div class="card" data-g="mine" style="margin-bottom:24px">' +
    '<h2>' + t('welcome_t') + '</h2><ol class="steps"><li>' + t('welcome_1') + '</li><li>' + t('welcome_2') + '</li><li>' + t('welcome_3') + '</li></ol>' +
    '<div class="row" style="margin-top:12px"><button class="btn primary" id="toSet">' + t('welcome_btn') + '</button><span class="hint">' + t('welcome_demo') + '</span></div></div>';
}
function builtinCard(p) {
  const sz = BOR.outSize(p.layout);
  return '<div class="ocard bcard" data-p="' + esc(p.key) + '"><div class="thumb checker" data-open title="' + t('use_now') + '"></div><div class="info">' +
    '<div class="title"><b title="' + esc(p.name) + '">' + esc(p.name) + '</b><span class="tag">' + sz.w + '×' + sz.h + '</span></div><div class="hint bdesc">' + esc(p.desc) + '</div><div class="acts2">' +
    '<button class="btn primary small main" data-use>' + IC('link') + t('use_now') + '</button><button class="btn small" data-mod>' + IC('edit') + t('edit') + '</button></div></div></div>';
}
// Makes a new overlay from a ready one. "edit" opens the workshop; otherwise its OBS link is copied right away.
async function addFrom(src, edit) {
  const o = clone(src.layout);
  o.id = uid(); o.name = freeName(String(src.name).slice(0, 60)); o.template = false; delete o.archived;
  if (src.preset) { o.group = src.group; o.preset = src.preset; } else o.group = '';
  o.lang = o.lang || S.lang; if (o.demoInObs == null) o.demoInObs = false;
  await putNow(o); S.overlays.push(o);
  if (edit) return openInWorkshop(o.id);
  go('home');
  const card = $('.ocard[data-id="' + o.id + '"]');
  if (card) { card.scrollIntoView({ block: 'center' }); card.classList.add('fresh'); }
  copyText(obsLink(o), t('added_copied'));
}
// How big the overlay is on the stream. The picture stays sharp at any of these.
const SCALES = [0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4];
function scaleSelect(o) {
  const cur = BOR.outScale(o), list = SCALES.indexOf(cur) < 0 ? SCALES.concat(cur).sort((x, y) => x - y) : SCALES;
  return '<select class="szsel" data-scale title="' + esc(t('size_obs')) + '">' + list.map(k => {
    const s = BOR.outSize(Object.assign({}, o, { scale: k }));
    return '<option value="' + k + '"' + (k === cur ? ' selected' : '') + '>' + k + '× · ' + s.w + '×' + s.h + '</option>';
  }).join('') + '</select>';
}
function overlayCard(o, kind) {
  const sz = BOR.outSize(o);
  const btn = (act, cls, ic, label, title) => '<button class="btn small ' + cls + '" data-act="' + act + '"' + (title ? ' title="' + esc(title) + '"' : '') + '>' + IC(ic) + label + '</button>';
  const more = '<button class="btn small icon" data-act="more" title="' + t('more') + '">' + IC('more') + '</button>';
  const acts = kind === 'tpl' ? btn('use', 'primary main', 'plus', t('use_tpl')) + more
    : kind === 'arch' ? btn('restore', 'main', 'refresh', t('restore')) + btn('copy', '', 'link', t('copy_obs'), t('copy_obs_t')) + more
      : btn('copy', 'primary wide', 'link', t('copy_obs'), t('copy_obs_t')) + btn('edit', 'main', 'edit', t('edit')) + btn('share', 'main', 'upload', t('share')) + more;
  const size = kind ? '<span class="tag" title="' + esc(t('in_obs', { w: sz.w, h: sz.h })) + '">' + sz.w + '×' + sz.h + '</span>' : scaleSelect(o);
  return '<div class="ocard" data-id="' + esc(o.id) + '"><div class="thumb checker" data-open title="' + t(kind === 'tpl' ? 'use_tpl' : kind === 'arch' ? 'restore' : 'edit') + '"></div><div class="info">' +
    '<div class="title"><b title="' + esc(o.name) + '">' + esc(o.name) + '</b>' + size + '</div><div class="acts2">' + acts + '</div></div></div>';
}
// The "⋯" menu on a card: the rarer actions, with words, so the card itself stays clean.
function closeMenus(ev) {
  if (ev && ev.target && ev.target.closest && ev.target.closest('.menu')) { document.addEventListener('mousedown', closeMenus, { once: true }); return; }
  $$('.menu').forEach(m => m.remove());
}
function cardMenu(btn, o) {
  const open = btn.parentNode.querySelector('.menu');
  closeMenus();
  if (open) return;
  const items = o.template || o.archived ? [['export', 'download', 'export'], ['del', 'trash', 'del']]
    : [['dup', 'copy', 'dup'], ['tpl', 'star', 'as_tpl']].concat(presetOf(o) ? [['reset', 'refresh', 'reset_tpl']] : [], [['arch', 'archive', 'to_arch'], ['del', 'trash', 'del']]);
  const m = document.createElement('div');
  m.className = 'menu';
  m.innerHTML = items.map(([a, i, k]) => '<button data-m="' + a + '" class="' + (a === 'del' ? 'red' : '') + '">' + IC(i) + t(k) + '</button>').join('');
  btn.parentNode.appendChild(m);
  m.querySelectorAll('[data-m]').forEach(b => b.onclick = ev => { ev.stopPropagation(); m.remove(); cardAction(b.dataset.m, o); });
  setTimeout(() => document.addEventListener('mousedown', closeMenus, { once: true }), 0);
}
function renderHome() {
  const main = $('#main');
  const keep = main.querySelector('.page') ? main.querySelector('.page').scrollTop : 0;
  const noKey = S.server && !S.server.settings.keySet;
  // newest first: what you added last is at the top
  const list = overlays().filter(o => !o.archived).reverse(), arch = overlays().filter(o => o.archived).reverse(), tpls = templates().reverse();
  const ownTile = '<div class="newcard" id="newCard" title="' + t('create_own_sub') + '"><div class="plus">' + IC('plus') + '</div><b>' + t('create_own') + '</b><span class="hint">' + t('create_own_sub') + '</span></div>';
  main.innerHTML = '<div class="page"><div class="page-inner">' + (noKey ? welcomeHtml() : '') + heroHtml() +
    '<div class="phead"><h1 class="grow">' + t('home_title') + '</h1><button class="btn" id="importBtn" title="' + t('import_t') + '">' + IC('upload') + t('import') + '</button></div>' +
    '<p class="sub" style="margin-top:-10px">' + t('home_sub') + '</p>' +
    '<div class="grid">' + list.map(o => overlayCard(o)).join('') + ownTile + '</div>' +
    '<section class="osec" id="builtins"><div class="osec-h"><h2>' + t('tpls_built') + '</h2><div class="bar"></div><span class="hint">' + t('tpls_built_hint') + '</span></div><div class="grid">' + builtins().map(builtinCard).join('') + '</div></section>' +
    (tpls.length ? '<section class="osec"><div class="osec-h"><h2>' + t('my_tpls') + '</h2><div class="bar"></div><span class="hint">' + t('tpl_hint') + '</span></div><div class="grid">' + tpls.map(o => overlayCard(o, 'tpl')).join('') + '</div></section>' : '') +
    (arch.length ? '<details class="arch" id="arch"' + (S.archOpen ? ' open' : '') + '><summary>' + IC('archive') + t('arch') + ' (' + arch.length + ')</summary><p class="hint" style="margin-top:0">' + t('arch_hint') + '</p><div class="grid">' + arch.map(o => overlayCard(o, 'arch')).join('') + '</div></details>' : '') +
    '</div></div>';
  main.querySelector('.page').scrollTop = keep;
  drawThumbs();
  $('#newCard').onclick = createBlank;
  $('#importBtn').onclick = importFile;
  if ($('#newStream')) $('#newStream').onclick = async () => { await api('POST', '/api/session/reset'); await loadData(); toast(t('newstream_ok')); renderHome(); };
  if ($('#toSet')) $('#toSet').onclick = () => go('set');
  if ($('#allStats')) $('#allStats').ontoggle = ev => { S.moreStats = ev.target.open; };
  if ($('#arch')) $('#arch').ontoggle = ev => { S.archOpen = ev.target.open; if (S.archOpen) drawThumbs(); };
  $$('.bcard', main).forEach(card => {
    const p = builtins().find(x => x.key === card.dataset.p);
    const add = edit => addFrom({ name: p.name, layout: p.layout, group: p.group, preset: p.key }, edit);
    card.querySelector('[data-open]').onclick = card.querySelector('[data-use]').onclick = () => add(false);
    card.querySelector('[data-mod]').onclick = () => add(true);
  });
  $$('.ocard:not(.bcard)', main).forEach(card => {
    const o = byId(card.dataset.id);
    card.querySelector('[data-open]').onclick = () => o.template ? newOverlayDialog('t:' + o.id) : o.archived ? cardAction('restore', o) : openInWorkshop(o.id);
    card.querySelectorAll('[data-act]').forEach(b => b.onclick = () => b.dataset.act === 'more' ? cardMenu(b, o) : cardAction(b.dataset.act, o));
    const sel = card.querySelector('[data-scale]');
    if (sel) sel.onchange = async () => {
      const k = +sel.value;
      if (k === 1) delete o.scale; else o.scale = k;
      await putNow(o);
      const s = BOR.outSize(o);
      toast(t('size_set', { w: s.w, h: s.h }));
    };
  });
}
// "+ Create your own overlay": an empty canvas, straight into the workshop.
async function createBlank() {
  const n = overlays().filter(o => !o.group).length + 1;
  const o = { id: uid(), name: freeName((S.lang === 'en' ? 'My overlay ' : 'Мій оверлей ') + n), w: 500, h: 300, els: [], lang: S.lang, demoInObs: false, template: false, group: '' };
  await putNow(o); S.overlays.push(o); openInWorkshop(o.id);
}
// A free name like "Ranked (2)" when "Ranked" is taken.
function freeName(name) {
  const taken = new Set(S.overlays.map(o => o.name));
  if (!taken.has(name)) return name;
  for (let i = 2; ; i++) if (!taken.has(name + ' (' + i + ')')) return name + ' (' + i + ')';
}
function drawThumbs() {
  const d = previewData();
  $$('.ocard').forEach(card => {
    const th = card.querySelector('.thumb'); if (!th.clientWidth) return;
    const o = card.dataset.p ? (builtins().find(p => p.key === card.dataset.p) || {}).layout : byId(card.dataset.id);
    if (o) thumb(th, o, d);
  });
}
async function cardAction(act, o) {
  if (act === 'edit') return openInWorkshop(o.id);
  if (act === 'copy') return copyText(obsLink(o), t('copied_obs'));
  if (act === 'use') return newOverlayDialog('t:' + o.id);
  if (act === 'export') return exportFile(o);
  if (act === 'share') return shareDialog(o);
  if (act === 'arch' || act === 'restore') {
    if (act === 'arch') o.archived = true; else delete o.archived;
    await putNow(o);
    if (S.cur === o.id && o.archived) S.cur = null;
    toast(t(act === 'arch' ? 'archived_ok' : 'restored'));
    return renderHome();
  }
  if (act === 'reset') {
    const p = presetOf(o); if (!p) return;
    return modal('<h2>' + esc(t('reset_tpl_q', { n: o.name, p: p.name })) + '</h2><p class="hint">' + t('reset_tpl_t') + '</p>' +
      '<div class="row" style="justify-content:flex-end;margin-top:18px"><button class="btn" data-x>' + t('cancel') + '</button><button class="btn danger" data-y>' + t('reset_tpl_yes') + '</button></div>',
      (m, close) => {
        $('[data-x]', m).onclick = close; $('[data-x]', m).focus();
        $('[data-y]', m).onclick = async () => {
          close(); resetToPreset(o); await putNow(o);
          if (S.cur === o.id) { S.undo = []; S.redo = []; }
          toast(t('reset_tpl_ok'));
          if (S.view === 'home') renderHome(); else render();
        };
      });
  }
  if (act === 'del') return confirmBox(t('del_q', { n: o.name }), t('yes_del'), async () => {
    await api('DELETE', '/api/overlays/' + encodeURIComponent(o.id));
    S.overlays = S.overlays.filter(x => x.id !== o.id);
    if (S.cur === o.id) S.cur = null;
    if (S.view === 'ws') render(); else renderHome();
  });
  if (act === 'dup' || act === 'tpl') {
    const c = clone(o); c.id = uid(); c.template = act === 'tpl'; delete c.archived;
    c.name = act === 'tpl' ? o.name : freeName(o.name);
    await putNow(c); S.overlays.push(c);
    toast(act === 'tpl' ? t('tpl_saved') : t('all_saved'));
    if (S.view === 'home') renderHome();
    return c;
  }
}
async function openInWorkshop(id) { S.cur = id; S.sel = null; S.undo = []; S.redo = []; S.fitZoom = true; go('ws'); }

function newOverlayDialog(first) {
  if (first && first.startsWith('t:')) {
    const o = byId(first.slice(2));
    if (o) return addFrom({ name: o.name, layout: o }, true);
  }
  const all = PRESETS(S.lang).filter(p => p.group).map(p => ({ key: 'p:' + p.key, name: p.name, desc: p.desc, layout: p.layout, group: p.group, preset: p.key }))
    .concat(templates().map(o => ({ key: 't:' + o.id, name: o.name, desc: o.w + '×' + o.h, layout: o })));
  const card = p => '<div class="preset" data-k="' + esc(p.key) + '"><div class="thumb checker"></div><div class="pi"><b>' + esc(p.name) + '</b><span>' + esc(p.desc) + '</span>' +
    '<div class="row"><button class="btn primary small grow" data-use>' + t('use_now') + '</button><button class="btn small" data-mod>' + t('edit') + '</button></div></div></div>';
  modal('<h2>' + t('new_overlay') + '</h2><p class="sub">' + t('new_sub') + '</p>' +
    '<div class="row" style="margin-bottom:16px"><button class="btn" data-blank>' + IC('plus') + t('create_own') + '</button><span class="grow"></span><button class="btn" data-x>' + t('cancel') + '</button></div>' +
    '<div class="presets">' + all.map(card).join('') + '</div>',
    (m, close) => {
      const d = previewData();
      $$('.preset', m).forEach(el => {
        const p = all.find(x => x.key === el.dataset.k);
        requestAnimationFrame(() => thumb(el.querySelector('.thumb'), p.layout, d));
        el.querySelector('[data-use]').onclick = el.querySelector('.thumb').onclick = () => { close(); addFrom(p, false); };
        el.querySelector('[data-mod]').onclick = () => { close(); addFrom(p, true); };
      });
      $('[data-x]', m).onclick = close;
      $('[data-blank]', m).onclick = () => { close(); createBlank(); };
    });
}

// Export / import overlays as files, to share with others.
function exportFile(o) {
  const c = clone(o); delete c.template;
  const blob = new Blob([JSON.stringify({ app: 'ybrawl-studio', version: 1, overlay: c }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (o.name || 'overlay').replace(/[\\/:*?"<>|]+/g, '_') + '.overlay.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
// Layouts from files and from other players are not trusted: element numbers must really be numbers,
// because the workshop puts them into its HTML.
const EL_NUMS = ['x', 'y', 'w', 'h', 'rot', 'opacity', 'bright', 'sat', 'hue', 'blur', 'delay', 'fxSize'];
function validLayout(o) {
  const ok = o && typeof o === 'object' && Array.isArray(o.els) && o.w > 0 && o.h > 0 && o.w <= 4000 && o.h <= 4000 &&
    o.els.every(e => e && typeof e === 'object' && Object.prototype.hasOwnProperty.call(BOR.types, e.type) && typeof e.id === 'string');
  if (!ok) return false;
  o.w = Number(o.w); o.h = Number(o.h);
  o.els.forEach(e => EL_NUMS.forEach(k => {
    if (e[k] == null) return;
    const v = Number(e[k]);
    if (isFinite(v)) e[k] = v; else delete e[k];
  }));
  return true;
}
function importFile() {
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = '.json,application/json';
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      const o = j && j.overlay ? j.overlay : j;
      if (!validLayout(o)) throw new Error('bad');
      o.id = uid(); o.template = false; o.group = ''; delete o.preset; o.name = freeName(String(o.name || f.name.replace(/\.json$/i, '')).slice(0, 60));
      o.els.forEach(e => { e.id = String(e.id).replace(/[^\w-]/g, '').slice(0, 30) || uid('e'); });
      await putNow(o); S.overlays.push(o); toast(t('imported')); renderHome();
    } catch (e) { toast(t('import_bad')); }
  };
  inp.click();
}

// ===================== settings =====================
function renderSettings() {
  const s = S.server.settings, st = statusInfo();
  const sw = (id, on, label, hint) => '<label class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span class="sw"></span><span><b>' + label + '</b>' + (hint ? '<br><span class="hint">' + hint + '</span>' : '') + '</span></label>';
  const card = (g, ic, title, body) => '<div class="card" data-g="' + g + '"><h2><span class="hi">' + IC(ic) + '</span>' + title + '</h2>' + body + '</div>';
  const player = '<div class="status-box ' + st.cls + '" id="stBox"><span class="pill ' + st.cls + '" style="border:0;background:none;padding:0"><span class="dot"></span></span><span>' +
    esc(st.state === 'badkey' ? t('st_long_badkey') : st.text) + '</span></div>' +
    '<div class="field"><label>' + t('tag') + '</label><input class="input mono" id="tag" placeholder="' + t('tag_ph') + '" value="' + esc(s.tag) + '"></div>' +
    '<div class="field"><label>' + t('key') + '</label><input class="input mono" id="key" type="password" autocomplete="off" placeholder="' + esc(s.keySet ? t('key_new') : t('key_ph')) + '">' +
    (s.keySet ? '<span class="hint">' + t('key_saved', { h: esc(s.keyHint) }) + '</span>' : '') + '</div>' +
    '<div class="row"><button class="btn primary" id="saveKey">' + t('save_check') + '</button>' + (s.keySet ? '<button class="btn danger small" id="rmKey">' + t('remove_key') + '</button>' : '') + '</div>' +
    '<details class="guide" style="margin-top:16px"' + (s.keySet ? '' : ' open') + '><summary>' + t('guide') + '</summary><ol class="steps"><li>' + t('g1') + '</li><li>' + t('g2') + '</li><li>' + t('g3') + '</li><li>' + t('g4') + '</li></ol>' +
    '<button class="btn small" id="site" style="margin-top:8px">' + IC('ext') + t('open_site') + '</button></details><p class="hint" style="margin-bottom:0">' + IC('lock') + ' ' + t('privacy') + '</p>';
  const conn = sw('direct', !s.direct, t('proxy'), t('proxy_hint')) +
    '<div class="kv"><label>' + t('interval') + '</label><div class="row"><select class="input" id="interval" style="width:auto">' +
    [15, 30, 60, 120].map(v => '<option' + (v === s.interval ? ' selected' : '') + '>' + v + '</option>').join('') + '</select><span>' + t('sec') + '</span></div>' +
    '<label>' + t('port') + '</label><input class="input" id="port" type="number" min="1024" max="65535" value="' + s.port + '" style="width:120px"></div>' +
    '<p class="hint" style="margin:0">' + t('port_hint') + '</p>';
  const lang = '<div class="bigseg"><button data-l="uk" class="' + (S.lang === 'uk' ? 'on' : '') + '">UA<small>Українська</small></button><button data-l="en" class="' + (S.lang === 'en' ? 'on' : '') + '">EN<small>English</small></button></div>';
  const profile = '<div class="field" style="margin:0"><label>' + t('year') + '</label><input class="input" id="year" type="number" min="2016" max="' + new Date().getFullYear() + '" value="' + (s.year || '') + '" placeholder="2019" style="width:120px"><span class="hint">' + t('year_hint') + '</span></div>' +
    '<div class="field" style="margin:16px 0 0"><button class="btn danger small" id="resetProfile">' + t('reset_p') + '</button><span class="hint">' + t('reset_p_hint') + '</span></div>' +
    '<div class="field" style="margin:16px 0 0"><button class="btn danger small" id="resetAll">' + t('reset_all') + '</button><span class="hint">' + t('reset_all_hint') + '</span></div>';
  const obs = '<ol class="steps"><li>' + t('obs1') + '</li><li>' + t('obs2') + '</li><li>' + t('obs3') + '</li><li>' + t('obs4') + '</li></ol>';
  const about = '<p style="margin-top:0"><b>YBrawl Studio ' + esc(S.server.version) + '</b><br><span class="muted">' + t('about_line') + '</span></p>' +
    '<div class="field" id="upd"><button class="btn small" id="updCheck">' + IC('refresh') + t('upd_check') + '</button><span class="hint" id="updMsg"></span></div>' +
    '<details class="guide"><summary>' + t('hours_q') + '</summary><p class="muted" style="margin-top:0">' + t('hours_a') + '</p></details>' +
    '<p class="hint">' + t('fan_hint') + '</p><div class="link"><code style="color:var(--text);white-space:normal">' + esc(t('fan')) + '</code><button class="btn small icon" id="copyFan" title="' + t('copy') + '">' + IC('copy') + '</button></div>';
  $('#main').innerHTML = '<div class="page"><div class="page-inner"><div class="phead"><h1>' + t('set_title') + '</h1></div><div class="cols"><div>' +
    card('mine', 'key', t('g_player'), player) + card('profile', 'wifi', t('conn_t'), conn) +
    '</div><div>' + card('ranked', 'globe', t('lang_t'), lang) + card('stream', 'video', t('obs_t'), obs) + card('trophies', 'user', t('g_profile'), profile) + card('brawler', 'info', t('about'), about) +
    '</div></div></div></div>';
  const save = async body => { await api('POST', '/api/settings', body); await loadState(); };
  $('#saveKey').onclick = async () => {
    const b = { tag: $('#tag').value };
    if ($('#key').value.trim()) b.key = $('#key').value;
    $('#saveKey').disabled = true; $('#saveKey').textContent = t('checking');
    try { await save(b); S.server.status = await api('POST', '/api/check'); await loadData(); } catch (e) { }
    renderSettings(); refreshPill();
  };
  if ($('#rmKey')) $('#rmKey').onclick = async () => { await save({ key: '' }); await loadData(); renderSettings(); refreshPill(); };
  $('#site').onclick = () => openSite('https://developer.brawlstars.com');
  $('#direct').onchange = async e => { await save({ direct: !e.target.checked }); toast(t('saved')); };
  $('#interval').onchange = async e => { await save({ interval: +e.target.value }); toast(t('saved')); };
  $('#year').onchange = async e => { const v = +e.target.value || 0; if (v === 0 || (v >= 2016 && v <= new Date().getFullYear())) { await save({ year: v }); await loadData(); toast(t('saved')); } };
  $('#port').onchange = async e => { const v = +e.target.value; if (v >= 1024 && v <= 65535) { await save({ port: v }); toast(t('saved')); } };
  $$('[data-l]').forEach(b => b.onclick = () => $('[data-lang="' + b.dataset.l + '"]').click());
  $('#copyFan').onclick = () => copyText(t('fan'));
  $('#resetProfile').onclick = resetProfileDialog;
  $('#resetAll').onclick = resetAllDialog;
  $('#updCheck').onclick = () => checkUpdate(true);
  checkUpdate(false);
}

// Every overlay made from a ready-made template goes back to the template's look (same OBS links).
// One-button update from GitHub Releases.
async function checkUpdate(force) {
  const msg = $('#updMsg'), box = $('#upd');
  if (!msg) return;
  msg.textContent = t('upd_checking');
  let u;
  try { u = await (await fetch('/api/update' + (force ? '?force=1' : ''))).json(); } catch (e) { u = { error: 'offline' }; }
  if (!$('#updMsg')) return;
  S.update = u;
  if (u.newer) {
    msg.textContent = t('upd_new', { v: u.latest });
    if (u.canInstall && !$('#updGo')) {
      box.insertAdjacentHTML('beforeend', '<button class="btn violet small" id="updGo">' + IC('download') + t('upd_go') + '</button>');
      $('#updGo').onclick = installUpdate;
    }
  } else msg.textContent = u.latest ? t('upd_none') : t('upd_err');
}
async function installUpdate() {
  const b = $('#updGo'); if (b) b.disabled = true;
  $('#updMsg').textContent = t('upd_loading');
  let r;
  try { r = await api('POST', '/api/update/install'); } catch (e) { r = { ok: false }; }
  if (r && r.ok) { $('#updMsg').textContent = t('upd_restart'); return; }
  if (b) b.disabled = false;
  $('#updMsg').textContent = t('upd_fail');
}
function resetAllDialog() {
  const list = presetOverlays();
  if (!list.length) return modal('<h2>' + t('reset_all_q') + '</h2><p class="hint">' + t('reset_all_none') + '</p><div class="row" style="justify-content:flex-end;margin-top:18px"><button class="btn" data-x>' + t('ok') + '</button></div>',
    (m, close) => { $('[data-x]', m).onclick = close; $('[data-x]', m).focus(); });
  modal('<h2>' + t('reset_all_q') + '</h2><p class="sub" style="margin-bottom:6px">' + t('reset_all_t') + '</p><ul class="reset-list">' +
    list.map(o => '<li>' + esc(o.name) + (o.archived ? ' <span class="muted">(' + t('arch') + ')</span>' : '') + '</li>').join('') + '</ul>' +
    '<p class="hint">' + t('reset_all_keep') + '</p>' +
    '<div class="row" style="justify-content:flex-end;margin-top:18px"><button class="btn" data-x>' + t('cancel') + '</button><button class="btn danger" data-y>' + t('reset_all_yes') + '</button></div>',
    (m, close) => {
      $('[data-x]', m).onclick = close; $('[data-x]', m).focus();
      $('[data-y]', m).onclick = async () => {
        $('[data-y]', m).disabled = true;
        await flush();
        let n = 0;
        try { for (const o of list) if (resetToPreset(o)) { await putNow(o); n++; } } catch (e) { toast(t('err')); }
        S.undo = []; S.redo = [];
        close(); toast(t('reset_all_ok', { n }));
      };
    });
}

// Clears the player's data on the server. Overlays are not touched.
function resetProfileDialog() {
  modal('<h2>' + t('reset_p_q') + '</h2><p class="sub" style="margin-bottom:6px">' + t('reset_p_what') + '</p><ul class="reset-list">' +
    ['reset_p_l1', 'reset_p_l2', 'reset_p_l3', 'reset_p_l4'].map(k => '<li>' + t(k) + '</li>').join('') + '</ul>' +
    '<p class="hint">' + t('reset_p_keep') + '</p>' +
    '<div class="row" style="justify-content:flex-end;margin-top:18px"><button class="btn" data-x>' + t('cancel') + '</button><button class="btn danger" data-y>' + t('reset_p_yes') + '</button></div>',
    (m, close) => {
      $('[data-x]', m).onclick = close;
      $('[data-x]', m).focus();
      $('[data-y]', m).onclick = async () => {
        $('[data-y]', m).disabled = true;
        try {
          await api('POST', '/api/profile/reset');
          close();
          await loadState(); await loadData();
          toast(t('reset_p_ok'));
        } catch (e) { $('[data-y]', m).disabled = false; return; }
        if (S.view === 'set') renderSettings();
        refreshPill();
      };
    });
}

// ===================== workshop =====================
const DEFAULTS = {
  panel: () => ({ w: 320, h: 180, p: { style: 'game', color: 'rank', color2: 'rank2', radius: 24, border: 4, stripes: true, glow: true, shadow: true } }),
  text: () => ({ w: 260, h: 50, p: { text: '{rank}', font: 'Lilita One', size: 32, color: '#ffffff', align: 'left', outline: 1.4, shadow: true, fit: true } }),
  record: () => ({ w: 300, h: 36, p: { mode: 'ranked', style: 'auto', size: 22 } }),
  chip: () => ({ w: 150, h: 30, p: { text: '{eloChange} ELO', tone: 'change', hideZero: false, font: 'Rubik', weight: 800, size: 15, color: '#ffffff', outline: 1.2, radius: 8 } }),
  rankIcon: () => ({ w: 100, h: 100, loop: 'bob', p: { which: 'current', glow: true } }),
  icon: () => ({ w: 90, h: 90, loop: 'bob', p: { icon: 'trophy', color: '#ffe14d', glow: true } }),
  bar: () => ({ w: 320, h: 30, p: { source: 'rank', text: S.lang === 'en' ? '{toNext} to {nextRank}' : 'ще {toNext} до {nextRank}', font: 'Lilita One', size: 17, outline: 1.4, shadow: true, color: 'rank', color2: 'rank2', sweep: true, goal: 6000, goalFrom: 0, goalOf: 'elo', goalText: S.lang === 'en' ? '{goalLeft} to go' : 'ще {goalLeft}' } }),
  games: () => ({ w: 340, h: 42, p: { count: 5, mode: 'ranked', label: S.lang === 'en' ? 'last 5' : 'останні 5', showLabel: true, font: 'Rubik', weight: 800, size: 14, color: 'rgba(255,255,255,.8)', gap: 9 } }),
  fire: () => ({ w: 90, h: 50, p: { show: 'count', text: '×{flawless}', font: 'Lilita One', size: 26, color: '#ffb21f', color2: '#ff3d1f', textColor: '#ffffff', outline: 1.4, shadow: true, align: 'center' } }),
  stats: () => ({ w: 440, h: 90, p: { style: 'cards', items: ['trophies', 'bestTrophies', 'bestRank', 'wins3v3', 'fame', 'level'], cols: 0, gap: 8, font: 'Lilita One', size: 22, textColor: '#ffffff', outline: 1.2, shadow: true, labelSize: 11, radius: 12 } }),
  brawlers: () => ({ w: 440, h: 64, p: { source: 'recent', count: 3, layout: 'tiles', gap: 8, font: 'Lilita One', size: 17, textColor: '#ffffff', outline: 1.2, shadow: true, radius: 12, showMax: true } }),
  brawler: () => ({ w: 140, h: 140, p: { style: 'borderless', fit: 'contain' } }),
  avatar: () => ({ w: 90, h: 90, p: { radius: 16, frame: '#000000', frameWidth: 3, fit: 'cover', shadow: true } }),
  image: () => ({ w: 160, h: 160, p: { src: '', fit: 'contain', radius: 0 } }),
  rankup: () => ({ w: 420, h: 260, p: { radius: 22, size: 30 } }),
  report: () => ({ w: 460, h: 250, p: { sec: 12, radius: 22, font: 'Lilita One', always: false } }),
  fame: () => ({ w: 90, h: 90, loop: 'bob', p: { glow: true } }),
  streak: () => ({ w: 300, h: 40, p: { mode: 'ranked', min: 2, winColor: '#5dff83', lossColor: '#ff6b6b', font: 'Lilita One', size: 24, outline: 1.4, shadow: true, fire: true } })
};

function cur() { return byId(S.cur); }
// The selection is one element (its id) or a whole group ('g:' + group id).
function isG(id) { return typeof id === 'string' && id.startsWith('g:'); }
function selEl() { const o = cur(); return o && S.sel && !isG(S.sel) ? o.els.find(e => e.id === S.sel) || null : null; }
function grpEls(g) { const o = cur(); return o && g ? o.els.filter(e => e.grp === g) : []; }
function selEls() { if (!S.sel) return []; if (isG(S.sel)) return grpEls(S.sel.slice(2)); const e = selEl(); return e ? [e] : []; }
function bboxOf(els) {
  const x = Math.min(...els.map(e => e.x)), y = Math.min(...els.map(e => e.y));
  return { x, y, w: Math.max(...els.map(e => e.x + e.w)) - x, h: Math.max(...els.map(e => e.y + e.h)) - y };
}

// Every change goes through change(): it remembers the old state for undo and saves.
let mergeKey = null, mergeAt = 0;
function change(fn, key) {
  const o = cur(); if (!o) return;
  const now = Date.now();
  if (!key || key !== mergeKey || now - mergeAt > 900) {
    S.undo.push(JSON.stringify(o)); if (S.undo.length > 150) S.undo.shift(); S.redo = [];
  }
  mergeKey = key; mergeAt = now;
  fn(o);
  markDirty(o);
  drawCanvas(); renderLayers(); undoButtons();
}
function restore(json) {
  const o = cur(), n = JSON.parse(json);
  Object.keys(o).forEach(k => delete o[k]); Object.assign(o, n);
  if (S.sel && !selEls().length) S.sel = null;
  markDirty(o); drawCanvas(); renderLayers(); renderProps(); undoButtons(); syncToolbar();
}
function undo() { const o = cur(); if (!o || !S.undo.length) return; S.redo.push(JSON.stringify(o)); restore(S.undo.pop()); mergeKey = null; }
function redo() { const o = cur(); if (!o || !S.redo.length) return; S.undo.push(JSON.stringify(o)); restore(S.redo.pop()); mergeKey = null; }
function undoButtons() { const u = $('#undo'), r = $('#redo'); if (u) u.disabled = !S.undo.length; if (r) r.disabled = !S.redo.length; }

function renderWorkshop() {
  const list = overlays().filter(o => !o.archived);
  if (!cur() || cur().template || cur().archived) S.cur = list.length ? list[0].id : null;
  const o = cur();
  const main = $('#main');
  if (!o) {
    main.innerHTML = '<div class="page"><div class="page-inner" style="text-align:center;padding-top:80px"><h1>' + t('ws_none') + '</h1><p></p><button class="btn primary" id="nw">' + IC('plus') + t('new_overlay') + '</button></div></div>';
    $('#nw').onclick = () => newOverlayDialog();
    return;
  }
  const zb = (id, ic, title) => '<button class="btn small icon ghost" id="' + id + '" title="' + esc(title || '') + '">' + IC(ic) + '</button>';
  main.innerHTML = '<div class="wsbar"><button class="btn" id="back">← ' + t('back_home') + '</button>' +
    '<input class="input wsname" id="wsName" maxlength="60" value="' + esc(o.name) + '" title="' + t('ov_name') + '">' +
    '<button class="btn small ghost" id="undo" title="' + t('undo') + '">' + IC('undo') + t('undo_s') + '</button><button class="btn small ghost" id="redo" title="' + t('redo') + '">' + IC('redo') + t('redo_s') + '</button>' +
    '<span class="grow"></span><span class="saved" id="saved"></span>' +
    '<button class="btn" id="shareBtn">' + IC('upload') + t('share') + '</button><button class="btn primary" id="copyLink" title="' + t('copy_obs_t') + '">' + IC('link') + t('copy_obs') + '</button></div>' +
    '<div class="ws"><div class="side"><div class="seg full big" id="wsTabs"><button data-wt="add">' + IC('plus') + t('ws_tab_add') + '</button><button data-wt="list">' + t('ws_tab_list') + ' <span id="cnt"></span></button></div>' +
    '<div class="pane" id="paneAdd"><div class="seg full" id="addTabs"><button data-at="el" class="' + (S.addTab !== 'bl' ? 'on' : '') + '">' + t('tab_el') + '</button><button data-at="bl" class="' + (S.addTab === 'bl' ? 'on' : '') + '">' + t('tab_bl') + '</button></div><div class="addbox" id="addbox"></div></div>' +
    '<div class="pane" id="paneList"><p class="hint" style="margin:4px 12px 10px">' + t('list_hint') + '</p><div class="layers" id="layers"></div></div></div>' +
    '<div class="center"><div class="viewport" id="vp"><div class="pad" id="pad"><div class="canvas" id="canvas"><div class="scaler" id="scaler"></div></div></div></div>' +
    '<div class="botbar">' + zb('zOut', 'minus') + '<span id="zLbl" class="saved" style="min-width:40px;text-align:center"></span>' + zb('zIn', 'plus') + zb('zFit', 'fit', t('zoom_fit')) +
    '<span class="sep"></span><select class="input" id="bgSel" title="' + t('bg') + '">' + ['checker', 'dark', 'light', 'green', 'game'].map(b => '<option value="' + b + '"' + (S.bg === b ? ' selected' : '') + '>' + t('bg') + ': ' + t('bg_' + b) + '</option>').join('') + '</select>' +
    '<button class="btn small' + (S.snap ? '' : ' ghost') + '" id="snapBtn">' + IC('magnet') + t('snap') + '</button><span class="grow"></span>' +
    '<div class="seg"><button data-demo="0" class="' + (!S.demo ? 'on' : '') + '">' + t('num_mine') + '</button><button data-demo="1" class="' + (S.demo ? 'on' : '') + '">' + t('num_demo') + '</button></div></div></div>' +
    '<div class="side right"><h3 id="propsTitle">' + t('props') + '</h3><div class="props" id="props"></div></div></div>';

  const wsTab = v => {
    S.wsTab = v;
    $$('[data-wt]').forEach(x => x.classList.toggle('on', x.dataset.wt === v));
    $('#paneAdd').hidden = v !== 'add'; $('#paneList').hidden = v !== 'list';
  };
  $$('[data-wt]').forEach(b => b.onclick = () => wsTab(b.dataset.wt));
  wsTab(S.wsTab);
  $$('[data-at]').forEach(b => b.onclick = () => { S.addTab = b.dataset.at; $$('[data-at]').forEach(x => x.classList.toggle('on', x === b)); renderAddBox(); });
  $('#back').onclick = () => { flush(); go('home'); };
  $('#wsName').oninput = ev => change(() => { o.name = ev.target.value.slice(0, 60); }, 'oname');
  $('#shareBtn').onclick = async () => { await flush(); shareDialog(cur()); };
  $('#undo').onclick = undo; $('#redo').onclick = redo;
  $('#zIn').onclick = () => setZoom(S.zoom * 1.2); $('#zOut').onclick = () => setZoom(S.zoom / 1.2);
  $('#zFit').onclick = () => { S.fitZoom = true; layoutCanvas(); };
  $('#bgSel').onchange = e => { S.bg = e.target.value; layoutCanvas(); };
  $('#snapBtn').onclick = e => { S.snap = !S.snap; e.currentTarget.classList.toggle('ghost', !S.snap); };
  $$('[data-demo]').forEach(b => b.onclick = () => { S.demo = b.dataset.demo === '1'; $$('[data-demo]').forEach(x => x.classList.toggle('on', x === b)); drawCanvas(); if (!S.demo && !live()) toast(t('nolive')); });
  $('#copyLink').onclick = () => copyText(obsLink(o), t('copied_obs'));
  $('#vp').addEventListener('wheel', e => { if (e.ctrlKey) { e.preventDefault(); setZoom(S.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1)); } }, { passive: false });
  setupCanvasMouse();
  renderAddBox(); layoutCanvas(); renderLayers(); renderProps(); undoButtons(); savedLabel();
}
function syncToolbar() { const n = $('#wsName'), o = cur(); if (n && o && document.activeElement !== n) n.value = o.name; }

// The "Add" box: single elements, or ready blocks and other overlays to mix in.
function renderAddBox() {
  const box = $('#addbox'); if (!box) return;
  const item = (attr, val, ic, name, desc) => '<button ' + attr + '="' + esc(val) + '"><span class="ic">' + IC(ic) + '</span><span><b>' + esc(name) + '</b>' + (desc ? '<small>' + esc(desc) + '</small>' : '') + '</span></button>';
  if (S.addTab === 'bl') {
    box.innerHTML = '<p class="hint">' + t('bl_hint') + '</p><div class="addlist">' +
      BLOCKS(S.lang).map(b => item('data-bl', b.key, b.els.length > 1 ? 'blocks' : b.els[0].type, b.name)).join('') +
      '<button id="fromOv"><span class="ic">' + IC('copy') + '</span><span><b>' + t('from_ov') + '</b></span></button></div>';
    $$('[data-bl]', box).forEach(b => b.onclick = () => { const bl = BLOCKS(cur().lang || S.lang).find(x => x.key === b.dataset.bl); if (bl) insertEls(bl.els, bl.w, bl.h, bl.name); });
    $('#fromOv', box).onclick = fromOverlayDialog;
  } else {
    box.innerHTML = '<p class="hint">' + t('add_hint2') + '</p>' + CATS.map(([c, types]) => '<div class="cat">' + t(c) + '</div><div class="addlist">' +
      types.map(k => item('data-add', k, k, t('t_' + k), t('d_' + k))).join('') + '</div>').join('');
    $$('[data-add]', box).forEach(b => b.onclick = () => addElement(b.dataset.add));
  }
}

function setZoom(z) { S.fitZoom = false; S.zoom = clamp(z, 0.1, 6); layoutCanvas(); }
function layoutCanvas() {
  const o = cur(), cv = $('#canvas'), vp = $('#vp'); if (!o || !cv) return;
  if (S.fitZoom) S.zoom = clamp(Math.min((vp.clientWidth - 120) / o.w, (vp.clientHeight - 120) / o.h), 0.1, 3);
  cv.style.width = o.w * S.zoom + 'px'; cv.style.height = o.h * S.zoom + 'px';
  cv.className = 'canvas ' + (S.bg === 'checker' ? 'checker' : 'bg-' + S.bg);
  $('#scaler').style.transform = 'scale(' + S.zoom + ')';
  $('#zLbl').textContent = Math.round(S.zoom * 100) + '%';
  drawCanvas();
}
function drawCanvas() {
  const o = cur(), sc = $('#scaler'); if (!o || !sc) return;
  if (sc._ov !== o.id) { sc._bo = null; sc._ov = o.id; }
  BOR.render(sc, o, previewData(), { edit: true });
  $$('.bo-el', sc).forEach(n => { const e = o.els.find(x => x.id === n.dataset.id); n.classList.toggle('locked', !!(e && e.locked)); });
  let eh = $('#emptyHint');
  if (!o.els.length) {
    if (!eh) { eh = document.createElement('div'); eh.id = 'emptyHint'; eh.className = 'emptyhint'; $('#canvas').appendChild(eh); }
    eh.textContent = t('empty_canvas');
  } else if (eh) eh.remove();
  drawSel();
}
function selBox(b, cls, handles, label) {
  const z = S.zoom, box = document.createElement('div');
  box.className = 'sel' + (cls ? ' ' + cls : '');
  Object.assign(box.style, { left: b.x * z + 'px', top: b.y * z + 'px', width: b.w * z + 'px', height: b.h * z + 'px' });
  for (const h of handles) {
    const d = document.createElement('div'); d.className = 'h ' + h; d.dataset.h = h;
    d.style.left = (h.includes('w') ? 0 : h.includes('e') ? 100 : 50) + '%';
    d.style.top = (h.includes('n') ? 0 : h.includes('s') ? 100 : 50) + '%';
    box.appendChild(d);
  }
  if (label) { const sz = document.createElement('div'); sz.className = 'sz'; sz.textContent = label; box.appendChild(sz); }
  $('#canvas').appendChild(box);
}
function drawSel() {
  const cv = $('#canvas'); if (!cv) return;
  $$('.sel', cv).forEach(x => x.remove());
  const o = cur();
  $$('.bo-el', cv).forEach(n => { const e = o.els.find(x => x.id === n.dataset.id); n.classList.toggle('offstage', !!(e && (e.type === 'rankup' || (e.type === 'report' && !(e.p || {}).always)) && S.sel !== e.id)); });
  const els = selEls().filter(e => !e.hidden); if (!els.length) return;
  const g = isG(S.sel), b = bboxOf(els), locked = els.every(e => e.locked);
  const one = !g && els[0];
  if (one && one.grp) { const ge = grpEls(one.grp).filter(e => !e.hidden); if (ge.length > 1) selBox(bboxOf(ge), 'grp', [], ''); }
  selBox(b, g ? 'grp' : '', locked ? [] : g ? ['nw', 'ne', 'se', 'sw'] : ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'],
    Math.round(b.w) + ' × ' + Math.round(b.h) + (g ? ' · ' + t('grp') : '') + (locked ? ' · ' + (S.lang === 'en' ? 'locked' : 'закріплено') : ''));
}
function select(id) { S.sel = id; drawSel(); renderLayers(); renderProps(); }

// Snapping: edges and centres stick to the canvas and to other elements.
function snapPoints(skip) {
  const o = cur(), xs = [0, o.w / 2, o.w], ys = [0, o.h / 2, o.h];
  o.els.forEach(e => { if (skip.has(e.id) || e.hidden) return; xs.push(e.x, e.x + e.w / 2, e.x + e.w); ys.push(e.y, e.y + e.h / 2, e.y + e.h); });
  return { xs, ys };
}
function snapAxis(vals, targets) { // vals: candidate positions of the moving box; returns shift + guide
  const th = 6 / S.zoom; let best = null;
  for (const v of vals) for (const tg of targets) { const d = tg - v; if (Math.abs(d) <= th && (!best || Math.abs(d) < Math.abs(best.d))) best = { d, at: tg }; }
  return best;
}
function showGuides(gx, gy) {
  const cv = $('#canvas'); $$('.guide-v,.guide-h', cv).forEach(x => x.remove());
  if (gx != null) { const g = document.createElement('div'); g.className = 'guide-v'; g.style.left = gx * S.zoom + 'px'; cv.appendChild(g); }
  if (gy != null) { const g = document.createElement('div'); g.className = 'guide-h'; g.style.top = gy * S.zoom + 'px'; cv.appendChild(g); }
}

// Resizing by a corner scales the content too (text size, gaps, borders), so a widget
// stays the same picture, only bigger or smaller. Shift + corner, or a side handle, changes only the box.
const SCALE_KEYS = ['size', 'subSize', 'labelSize', 'outline', 'radius', 'gap', 'border', 'frameWidth', 'spacing', 'minCard'];
function snapOf(e) { return { e, x: e.x, y: e.y, w: e.w, h: e.h, p: clone(e.p || {}), fxSize: e.fxSize }; }
function scaleContent(e, s, k) {
  e.p = clone(s.p);
  if (s.fxSize == null) delete e.fxSize; else e.fxSize = s.fxSize;
  if (Math.abs(k - 1) < 1e-4) return;
  SCALE_KEYS.forEach(key => { if (typeof s.p[key] === 'number') e.p[key] = Math.round(s.p[key] * k * 10) / 10; });
  if (typeof s.fxSize === 'number') e.fxSize = Math.round(s.fxSize * k * 10) / 10;
}
// Puts snapshots into a new box: positions and sizes follow, content scales by k.
function fitInto(snaps, b0, nb, k) {
  const kx = nb.w / b0.w, ky = nb.h / b0.h;
  snaps.forEach(s => {
    s.e.x = Math.round(nb.x + (s.x - b0.x) * kx); s.e.y = Math.round(nb.y + (s.y - b0.y) * ky);
    s.e.w = Math.max(2, Math.round(s.w * kx)); s.e.h = Math.max(2, Math.round(s.h * ky));
    if (k != null) scaleContent(s.e, s, k);
  });
}

function setupCanvasMouse() {
  const vp = $('#vp');
  vp.addEventListener('pointerdown', ev => {
    if (ev.button !== 0) return;
    const hd = ev.target.closest('.h'), node = ev.target.closest('.bo-el');
    if (!hd && !node) { if (ev.target.closest('.canvas') || ev.target === vp || ev.target.id === 'pad') select(null); return; }
    const o = cur();
    if (!hd) {
      const e = o.els.find(x => x.id === node.dataset.id); if (!e) return;
      let want = e.id;
      if (e.grp && !ev.altKey) { const cs = selEl(); if (!(cs && cs.grp === e.grp)) want = 'g:' + e.grp; }
      if (S.sel !== want) select(want);
    }
    const els = selEls().filter(x => !x.locked && !x.hidden);
    if (!els.length) return;
    ev.preventDefault();
    const mode = hd ? hd.dataset.h : 'move', group = isG(S.sel);
    const b0 = bboxOf(els), snaps = els.map(snapOf);
    const before = JSON.stringify(o); let moved = false;
    const pts = snapPoints(new Set(els.map(e => e.id)));
    const onMove = m => {
      const dx = (m.clientX - ev.clientX) / S.zoom, dy = (m.clientY - ev.clientY) / S.zoom;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 2 / S.zoom) return;
      moved = true;
      let gx = null, gy = null;
      const snapOn = S.snap && !m.altKey;
      if (mode === 'move') {
        let nx = b0.x + dx, ny = b0.y + dy;
        if (m.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) ny = b0.y; else nx = b0.x; }
        if (snapOn) {
          const bx = snapAxis([nx, nx + b0.w / 2, nx + b0.w], pts.xs), by = snapAxis([ny, ny + b0.h / 2, ny + b0.h], pts.ys);
          if (bx) { nx += bx.d; gx = bx.at; }
          if (by) { ny += by.d; gy = by.at; }
        }
        const sx = Math.round(nx - b0.x), sy = Math.round(ny - b0.y);
        snaps.forEach(s => { s.e.x = s.x + sx; s.e.y = s.y + sy; });
      } else {
        let x = b0.x, y = b0.y, w = b0.w, h = b0.h;
        if (mode.includes('e')) w = b0.w + dx;
        if (mode.includes('s')) h = b0.h + dy;
        if (mode.includes('w')) { x = b0.x + dx; w = b0.w - dx; }
        if (mode.includes('n')) { y = b0.y + dy; h = b0.h - dy; }
        const prop = mode.length === 2 && (group || !m.shiftKey);
        if (prop) {
          const minK = Math.max(6 / b0.w, 6 / b0.h);
          const k = Math.max(minK, Math.abs(w / b0.w - 1) > Math.abs(h / b0.h - 1) ? w / b0.w : h / b0.h);
          w = b0.w * k; h = b0.h * k;
          x = mode.includes('w') ? b0.x + b0.w - w : b0.x; y = mode.includes('n') ? b0.y + b0.h - h : b0.y;
          fitInto(snaps, b0, { x, y, w, h }, k);
        } else {
          if (snapOn) {
            if (mode.includes('e')) { const b = snapAxis([x + w], pts.xs); if (b) { w += b.d; gx = b.at; } }
            if (mode.includes('w')) { const b = snapAxis([x], pts.xs); if (b) { x += b.d; w -= b.d; gx = b.at; } }
            if (mode.includes('s')) { const b = snapAxis([y + h], pts.ys); if (b) { h += b.d; gy = b.at; } }
            if (mode.includes('n')) { const b = snapAxis([y], pts.ys); if (b) { y += b.d; h -= b.d; gy = b.at; } }
          }
          if (w < 6) { if (mode.includes('w')) x -= 6 - w; w = 6; }
          if (h < 6) { if (mode.includes('n')) y -= 6 - h; h = 6; }
          fitInto(snaps, b0, { x, y, w, h }, null);
        }
      }
      showGuides(gx, gy);
      drawCanvas(); updatePosFields();
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp);
      showGuides(null, null);
      if (moved) { S.undo.push(before); S.redo = []; mergeKey = null; markDirty(o); undoButtons(); renderProps(); }
    };
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
  });
  vp.addEventListener('dblclick', ev => {
    const node = ev.target.closest('.bo-el'); if (!node) return;
    const e = cur().els.find(x => x.id === node.dataset.id); if (!e) return;
    if (S.sel !== e.id) select(e.id);
    if (e.type === 'text' || e.type === 'chip') { const f = $('#props [data-k="text"]'); if (f) { f.focus(); f.select(); } }
  });
  if (window.ResizeObserver) new ResizeObserver(() => { if (S.fitZoom) layoutCanvas(); }).observe(vp);
}

function addElement(type) {
  const o = cur(), d = DEFAULTS[type]();
  const e = Object.assign({ id: uid('e'), type, name: t('t_' + type), anim: 'pop' }, d);
  e.w = Math.min(e.w, o.w); e.h = Math.min(e.h, o.h);
  e.x = Math.round((o.w - e.w) / 2); e.y = Math.round((o.h - e.h) / 2);
  change(o => o.els.push(e));
  select(e.id);
}
// Adds a block or another overlay's elements: scaled down to fit if needed, centred, kept together as a group.
function insertEls(src, srcW, srcH, name) {
  const o = cur(); if (!o || !src.length) return;
  const hasRankup = o.els.some(e => e.type === 'rankup');
  src = src.filter(e => !(hasRankup && e.type === 'rankup'));
  if (!src.length) return;
  const k = Math.min(1, (o.w - 16) / srcW, (o.h - 16) / srcH);
  const nb = { x: Math.round((o.w - srcW * k) / 2), y: Math.round((o.h - srcH * k) / 2), w: srcW * k, h: srcH * k };
  const els = src.map(e0 => { const e = clone(e0); e.id = uid('e'); delete e.grp; delete e.gname; return e; });
  fitInto(els.map(snapOf), { x: 0, y: 0, w: srcW, h: srcH }, nb, k);
  const g = els.length > 1 ? uid('g') : '';
  if (g) els.forEach(e => { e.grp = g; e.gname = String(name || '').slice(0, 50); });
  change(o => { o.els.push(...els); });
  select(g ? 'g:' + g : els[0].id);
}
function fromOverlayDialog() {
  const me = cur(), list = overlays().filter(o => o.id !== me.id && o.els.length).concat(templates().filter(o => o.els.length));
  modal('<h2>' + t('from_ov') + '</h2><p class="sub">' + t('from_ov_t') + '</p><div class="presets">' +
    list.map(o => '<div class="preset" data-k="' + esc(o.id) + '"><div class="thumb checker"></div><div class="pi"><b>' + esc(o.name) + '</b><span>' + o.w + '×' + o.h + '</span></div></div>').join('') +
    '</div><div class="row" style="justify-content:flex-end"><button class="btn" data-x>' + t('cancel') + '</button></div>',
    (m, close) => {
      const d = previewData();
      $$('.preset', m).forEach(el => {
        const o = byId(el.dataset.k);
        requestAnimationFrame(() => thumb(el.querySelector('.thumb'), o, d));
        el.onclick = () => { close(); insertEls(o.els, o.w, o.h, o.name); };
      });
      $('[data-x]', m).onclick = close;
    });
}
// Copies of the selection (one element or a whole group), placed a little lower and to the right.
function copiesOf(els, shift) {
  const g = isG(S.sel) && els.length > 1 ? uid('g') : '';
  return els.map(e => { const c = clone(e); c.id = uid('e'); c.x += shift; c.y += shift; if (g) c.grp = g; else { delete c.grp; delete c.gname; } return c; });
}
function duplicate() {
  const els = selEls(); if (!els.length) return;
  const cs = copiesOf(els, 12);
  change(o => {
    const last = Math.max(...els.map(e => o.els.indexOf(e)));
    o.els.splice(last + 1, 0, ...cs);
  });
  select(cs[0].grp && cs.length > 1 ? 'g:' + cs[0].grp : cs[0].id);
}
function removeSel() {
  const ids = new Set(selEls().map(e => e.id)); if (!ids.size) return;
  change(o => { o.els = o.els.filter(x => !ids.has(x.id)); });
  select(null);
}
function moveZ(els, how) {
  change(o => {
    const set = new Set(els.map(e => e.id)), rest = o.els.filter(x => !set.has(x.id)), sel = o.els.filter(x => set.has(x.id));
    const first = o.els.findIndex(x => set.has(x.id));
    let at;
    if (how === 'top') at = rest.length;
    else if (how === 'bottom') at = 0;
    else {
      const before = o.els.slice(0, first).filter(x => !set.has(x.id)).length;
      at = clamp(before + (how === 'up' ? 1 : -1), 0, rest.length);
    }
    rest.splice(at, 0, ...sel); o.els = rest;
  });
}
function ungroup(g) {
  change(o => o.els.forEach(e => { if (e.grp === g) { delete e.grp; delete e.gname; } }));
  select(null);
}

// ----- layers -----
function renderLayers() {
  const box = $('#layers'), o = cur(); if (!box || !o) return;
  const rows = o.els.slice().reverse(), gSel = isG(S.sel) ? S.sel.slice(2) : null;
  if ($('#cnt')) $('#cnt').textContent = o.els.length;
  box.innerHTML = rows.map(e => '<div class="layer' + (e.id === S.sel || (gSel && e.grp === gSel) ? ' on' : '') + (e.grp ? ' ingrp' : '') + '" draggable="true" data-id="' + esc(e.id) + '" title="' + t('rename') + '">' +
    '<span class="lic">' + IC(e.type) + '</span><span class="ln">' + esc(e.name || t('t_' + e.type)) + '</span>' +
    (e.grp ? '<button class="lb" data-a="grp" title="' + esc(t('sel_grp') + (e.gname ? ': ' + e.gname : '')) + '">' + IC('group') + '</button>' : '') +
    '<button class="lb' + (e.hidden ? ' off' : '') + '" data-a="hide" title="' + t('hide') + '">' + IC(e.hidden ? 'eyeOff' : 'eye') + '</button>' +
    '<button class="lb' + (e.locked ? '' : ' off') + '" data-a="lock" title="' + t('lock') + '">' + IC('lock') + '</button></div>').join('');
  $$('.layer', box).forEach(row => {
    const e = o.els.find(x => x.id === row.dataset.id);
    row.onclick = ev => {
      const b = ev.target.closest('[data-a]'), a = b && b.dataset.a;
      if (a === 'hide') return change(() => { e.hidden = !e.hidden; });
      if (a === 'lock') return change(() => { e.locked = !e.locked; }), drawSel();
      if (a === 'grp') return select('g:' + e.grp);
      select(e.id);
    };
    row.ondblclick = ev => {
      if (ev.target.closest('[data-a]')) return;
      const ln = row.querySelector('.ln');
      ln.innerHTML = '<input class="input" style="padding:2px 6px" value="' + esc(e.name || '') + '">';
      const inp = ln.firstChild; inp.focus(); inp.select();
      const done = () => { const v = inp.value.trim().slice(0, 50); if (v && v !== e.name) change(() => { e.name = v; }); else renderLayers(); renderProps(); };
      inp.onblur = done; inp.onkeydown = k => { if (k.key === 'Enter') inp.blur(); if (k.key === 'Escape') { inp.value = e.name; inp.blur(); } };
    };
    row.ondragstart = ev => { ev.dataTransfer.setData('text/plain', e.id); };
    row.ondragover = ev => { ev.preventDefault(); row.classList.add('drag-over'); };
    row.ondragleave = () => row.classList.remove('drag-over');
    row.ondrop = ev => {
      ev.preventDefault(); row.classList.remove('drag-over');
      const id = ev.dataTransfer.getData('text/plain'); if (!id || id === e.id) return;
      change(o => { // dropped row goes above the target row (= right after it in drawing order)
        const m = o.els.find(x => x.id === id); if (!m) return;
        o.els = o.els.filter(x => x.id !== id);
        o.els.splice(o.els.findIndex(x => x.id === e.id) + 1, 0, m);
      });
    };
  });
}

// ----- properties -----
const RANKC = [['rank', 'rank_c'], ['rank2', 'rank_c2'], ['rankSoft', 'rank_cs']];
const SWATCHES = ['#ffffff', '#000000', '#ffe14d', '#ffcf3a', '#ff8a1f', '#ff4b4b', '#ff4fa3', '#c27bff', '#8b5cff', '#4fc3ff', '#2fcf55', '#1c2140'];
function toHex(v) {
  if (/^#[0-9a-f]{6}$/i.test(v)) return v;
  if (/^#[0-9a-f]{3}$/i.test(v)) return '#' + v.slice(1).replace(/./g, '$&$&');
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(v || '');
  return m ? '#' + [m[1], m[2], m[3]].map(x => (+x).toString(16).padStart(2, '0')).join('') : '#ffffff';
}

// Field builders: each returns HTML; values are read back through data-k / data-kind.
function F(label, inner, full) { return full ? '<div class="field" style="margin-bottom:10px"><label>' + label + '</label>' + inner + '</div>' : '<div class="prow"><label>' + label + '</label><div>' + inner + '</div></div>'; }
const fld = {
  text: (k, v, ph) => '<input class="input" data-k="' + k + '" value="' + esc(v) + '" placeholder="' + esc(ph || '') + '">',
  num: (k, v, min, max, step) => '<input class="input" type="number" data-k="' + k + '" data-kind="num" value="' + esc(v) + '"' + (min != null ? ' min="' + min + '"' : '') + (max != null ? ' max="' + max + '"' : '') + ' step="' + (step || 1) + '">',
  range: (k, v, min, max, step, unit) => '<div class="rng"><input type="range" data-k="' + k + '" data-kind="num" min="' + min + '" max="' + max + '" step="' + (step || 1) + '" value="' + esc(v) + '"><span data-show="' + k + '">' + esc(v) + (unit || '') + '</span></div>',
  bool: (k, v, label) => '<label class="switch" style="margin:0 0 8px"><input type="checkbox" data-k="' + k + '" data-kind="bool"' + (v ? ' checked' : '') + '><span class="sw"></span><span>' + label + '</span></label>',
  select: (k, v, opts) => '<select class="input" data-k="' + k + '">' + opts.map(([val, lab]) => '<option value="' + esc(val) + '"' + (String(v) === String(val) ? ' selected' : '') + '>' + esc(lab) + '</option>').join('') + '</select>',
  seg: (k, v, opts) => '<div class="seg" data-seg="' + k + '">' + opts.map(([val, lab]) => '<button data-v="' + esc(val) + '" class="' + (String(v) === String(val) ? 'on' : '') + '">' + esc(lab) + '</button>').join('') + '</div>',
  color: (k, v, rank, allowNone) => '<div class="colorrow" data-color="' + k + '">' +
    (rank ? RANKC.map(([val, lab]) => '<button class="rankopt' + (v === val ? ' on' : '') + '" data-cv="' + val + '">' + t(lab) + '</button>').join('') : '') +
    (allowNone ? '<button class="rankopt' + (!v ? ' on' : '') + '" data-cv="">' + t('none') + '</button>' : '') +
    '<input type="color" value="' + toHex(v) + '">' + SWATCHES.map(s => '<span class="sw8' + (v === s ? ' on' : '') + '" style="background:' + s + '" data-cv="' + s + '"></span>').join('') +
    '<input class="input mono" data-ctext style="width:100%;margin-top:2px;padding:4px 7px;font-size:12px" value="' + esc(v || '') + '"></div>',
  font: (k, v) => '<select class="input" data-k="' + k + '">' + BOR.FONTS.map(f => '<option value="' + esc(f.id) + '" style="font-family:' + esc(f.css) + '"' + (f.id === v ? ' selected' : '') + '>' + esc(f.id) + '</option>').join('') + '</select>',
  tpl: (k, v, extra) => '<textarea class="input" rows="2" data-k="' + k + '" style="resize:vertical">' + esc(v) + '</textarea>' + more('tok', t('ins_data'), '<div class="tokens">' +
    BOR.TOKENS.concat(extra || []).map(tk => '<button data-tok="' + tk[0] + '" data-for="' + k + '" title="' + esc(S.lang === 'en' ? tk[2] : tk[1]) + '">' + esc(S.lang === 'en' ? tk[2] : tk[1]) + '</button>').join('') + '</div>')
};
function textFields(p, opt) {
  opt = opt || {};
  const ck = opt.colorKey || 'color', c2k = opt.color2Key || 'color2';
  const basic = F(t('font'), fld.font('font', p.font || 'Lilita One')) +
    F(t('size'), fld.range('size', p.size || 24, 6, 160, 1, 'px')) +
    F(opt.colorLabel || t('color'), fld.color(ck, p[ck] || '#ffffff', true)) +
    (opt.noAlign ? '' : F(t('align'), fld.seg('align', p.align || 'left', [['left', '⇤'], ['center', '↔'], ['right', '⇥']])));
  const extra = (opt.extra || '') +
    F(t('weight'), fld.select('weight', p.weight || '', [['', 'Auto'], [400, '400'], [600, '600'], [700, '700'], [800, '800'], [900, '900']])) +
    fld.bool('gradient', p.gradient, t('gradient')) + (p.gradient ? F(t('color2'), fld.color(c2k, p[c2k] || '#ffcf3a', true)) : '') +
    F(t('outline'), fld.range('outline', p.outline || 0, 0, 8, 0.2, 'px')) + (p.outline > 0 ? F(t('outline_c'), fld.color('outlineColor', p.outlineColor || '#000000', true)) : '') +
    F(t('spacing'), fld.range('spacing', p.spacing || 0, -3, 20, 0.5, 'px')) +
    fld.bool('shadow', p.shadow, t('shadow')) + fld.bool('glow', p.glow, t('glow')) + (p.glow && !p.shadow ? F(t('glow_c'), fld.color('glowColor', p.glowColor || 'rank', true)) : '') +
    fld.bool('upper', p.upper, t('upper')) + fld.bool('italic', p.italic, t('italic'));
  return basic + more('txt', t('more_text'), extra);
}
function typeFields(e) {
  const p = e.p || {};
  switch (e.type) {
    case 'panel': return F(t('style'), fld.seg('style', p.style || 'game', [['game', t('st_game')], ['glass', t('st_glass')], ['solid', t('st_solid')], ['outline', t('st_outline')]]), true) +
      F(t('color'), fld.color('color', p.color || 'rank', true)) + F(t('radius'), fld.range('radius', p.radius == null ? 24 : p.radius, 0, 120, 1, 'px')) +
      more('look', t('more_look'), (p.style !== 'outline' && p.style !== 'glass' ? F(t('color2'), fld.color('color2', p.color2 || 'rank2', true)) : '') +
        (!p.style || p.style === 'game' ? F(t('inner'), fld.color('fill', p.fill || '#1c2140')) + F(t('inner2'), fld.color('fill2', p.fill2 || '#0d1024')) : '') +
        F(t('border'), fld.range('border', p.border == null ? 4 : p.border, 0, 30, 1, 'px')) +
        (p.style === 'glass' ? F(t('glass_op'), fld.range('opacity', p.opacity == null ? 0.62 : p.opacity, 0, 1, 0.02)) : '') +
        fld.bool('stripes', p.stripes !== false, t('stripes')) + fld.bool('glow', p.glow !== false, t('glow')) + fld.bool('shadow', p.shadow !== false, t('shadow')));
    case 'text': return F(t('content'), fld.tpl('text', p.text || ''), true) + rankIcField(p) + textFields(p, { extra: fld.bool('fit', p.fit !== false, t('fit')) });
    case 'chip': return F(t('content'), fld.tpl('text', p.text || ''), true) + rankIcField(p) +
      F(t('tone'), fld.seg('tone', p.tone || 'plain', [['plain', t('tone_plain')], ['change', t('tone_change')]])) +
      (p.tone === 'change' ? F(t('change_of'), fld.seg('changeOf', p.changeOf || 'elo', [['elo', t('elo')], ['trophies', t('trophies')]])) + fld.bool('hideZero', p.hideZero !== false, t('hide_zero'))
        : F(t('bgc'), fld.color('bg', p.bg || 'rgba(255,255,255,.12)', true))) +
      F(t('radius'), fld.range('radius', p.radius == null ? 8 : p.radius, 0, 60, 1, 'px')) + '<div class="gt" style="margin-top:8px">' + t('g_text') + '</div>' + textFields(p, { noAlign: true });
    case 'rankIcon': return F(t('which'), fld.seg('which', p.which || 'current', [['current', t('w_current')], ['next', t('w_next')], ['best', t('w_best')]])) +
      fld.bool('glow', p.glow !== false, t('glow')) + (p.which === 'next' ? fld.bool('dim', p.dim === true, t('dim')) : '');
    case 'icon': return F(t('ic_shape'), fld.select('icon', p.icon || 'trophy', BOR.ICON_NAMES.map(k => [k, t('ic_' + k)])), true) +
      fld.bool('glow', p.glow !== false, t('glow')) + (p.glow !== false ? F(t('color'), fld.color('color', p.color || '#ffe14d', true)) : '');
    case 'bar': return F(t('source'), fld.seg('source', p.source || 'rank', [['rank', t('src_rank')], ['trophies', t('src_trophies')], ['goal', t('src_goal')]]), true) +
      (p.source === 'goal'
        ? F(t('goal_of'), fld.seg('goalOf', p.goalOf || 'elo', [['elo', t('elo')], ['trophies', t('trophies')]])) + F(t('goal_from'), fld.num('goalFrom', p.goalFrom || 0, 0)) + F(t('goal_to'), fld.num('goal', p.goal || 0, 0)) +
          F(t('goal_text'), fld.tpl('goalText', p.goalText || '', [['goal', 'Ціль', 'Goal'], ['goalLeft', 'Залишилось', 'Left']]), true) + F(t('done_text'), fld.text('doneText', p.doneText || '', BOR.WORDS[cur().lang || 'uk'].goalDone))
        : F(t('content'), fld.tpl('text', p.text || ''), true)) +
      F(t('color'), fld.color('color', p.color || 'rank', true)) +
      more('look', t('more_look'), (p.source === 'goal' ? '' : F(t('max_text'), fld.text('maxText', p.maxText || '', BOR.WORDS[cur().lang || 'uk'].max))) +
        F(t('color2'), fld.color('color2', p.color2 || 'rank2', true)) +
        F(t('track'), fld.color('track', p.track || 'rgba(0,0,0,.55)')) + F(t('radius'), fld.range('radius', p.radius == null ? Math.round(e.h / 2) : p.radius, 0, 60, 1, 'px')) +
        fld.bool('sweep', p.sweep !== false, t('sweep')) + fld.bool('showText', p.showText !== false, t('show_text'))) +
      (p.showText !== false ? '<div class="gt" style="margin-top:12px">' + t('g_text') + '</div>' + textFields(p, { noAlign: true, colorKey: 'textColor', color2Key: 'textColor2', colorLabel: t('text_color') }) : '');
    case 'games': return F(t('count'), fld.range('count', p.count || 5, 1, BOR.GAMES_MAX, 1)) + F(t('mode'), fld.seg('mode', p.mode || 'ranked', [['ranked', t('m_ranked')], ['trophies', t('m_trophies')], ['all', t('m_all')]])) +
      F(t('order'), fld.seg('order', p.order || 'newLeft', [['newLeft', t('ord_new')], ['oldLeft', t('ord_old')]]), true) +
      fld.bool('delta', p.delta !== false, t('delta_on')) +
      fld.bool('showLabel', p.showLabel !== false, t('show_label')) + (p.showLabel !== false ? F(t('label'), fld.text('label', p.label || '')) : '') +
      more('look', t('more_look'), F(t('align'), fld.seg('align', p.align || 'left', [['left', '⇤'], ['center', '↔'], ['right', '⇥']])) + F(t('gap'), fld.range('gap', p.gap == null ? 9 : p.gap, 0, 40, 1, 'px')) +
        fld.bool('letters', p.letters !== false, t('letters')) + fld.bool('score', p.score, t('score_on')) + (p.score ? F(t('score_size'), fld.range('scoreSize', p.scoreSize == null ? 0.4 : p.scoreSize, 0.2, 0.7, 0.02)) : '') + fld.bool('showLive', p.showLive !== false, t('live_on')) +
        (p.delta !== false ? '<p class="hint" style="margin:2px 0 8px">' + t('delta_hint') + '</p>' + F(t('delta_size'), fld.range('deltaSize', p.deltaSize == null ? 0.3 : p.deltaSize, 0.15, 0.6, 0.01)) : '') +
        fld.bool('fire', p.fire !== false, t('fire_on')) + (p.fire !== false ? F(t('fire_c'), fld.color('fireColor', p.fireColor || '#ff7a1a', true)) : '') +
        (p.showLabel !== false ? F(t('font'), fld.font('font', p.font || 'Rubik')) + F(t('size'), fld.range('size', p.size || 14, 6, 60, 1, 'px')) + F(t('color'), fld.color('color', p.color || '#ffffff', true)) : ''));
    case 'record': return F(t('mode'), fld.seg('mode', p.mode || 'ranked', [['ranked', t('m_ranked')], ['all', t('m_all')]])) +
      F(t('rec_style'), fld.seg('style', p.style || 'auto', [['auto', t('auto')], ['words', t('rec_words')], ['icons', t('rec_icons')]]), true) +
      F(t('size'), fld.range('size', p.size || Math.round(e.h * 0.6), 8, 80, 1, 'px')) +
      F(t('align'), fld.seg('align', p.align || 'center', [['left', '⇤'], ['center', '↔'], ['right', '⇥']]));
    case 'fire': return '<p class="hint" style="margin-top:0">' + t('fire_hint') + '</p>' +
      F(t('fire_show'), fld.seg('show', p.show || 'last', [['last', t('fs_last')], ['count', t('fs_count')]]), true) +
      (p.show === 'count' ? fld.bool('showZero', p.showZero, t('show_zero')) : '') +
      fld.bool('fireGlow', p.fireGlow !== false, t('fire_ic')) + (p.fireGlow !== false ? F(t('fire_c'), fld.color('color', p.color || '#ffb21f', true)) : '') +
      F(t('content'), fld.tpl('text', p.text == null ? '' : p.text), true) + '<div class="gt" style="margin-top:8px">' + t('g_text') + '</div>' +
      textFields(p, { colorKey: 'textColor', color2Key: 'textColor2', colorLabel: t('text_color') });
    case 'stats': return F(t('style'), fld.seg('style', p.style || 'cards', [['cards', t('st_cards')], ['inline', t('st_inline')]]), true) +
      itemsField(p) + more('look', t('more_look'), fld.bool('hideEmpty', p.hideEmpty !== false, t('hide_empty')) + fld.bool('icons', p.icons !== false, t('icons')) +
      (p.style === 'inline'
        ? fld.bool('inlineLabels', p.inlineLabels, t('inline_labels')) + F(t('sep'), fld.text('sep', p.sep == null ? ' · ' : p.sep)) + F(t('align'), fld.seg('align', p.align || 'left', [['left', '⇤'], ['center', '↔'], ['right', '⇥']]))
        : F(t('cols'), fld.select('cols', p.cols || 0, [[0, t('auto')], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6']])) + F(t('gap'), fld.range('gap', p.gap == null ? 8 : p.gap, 0, 40, 1, 'px')) +
          fld.bool('textLeft', p.textAlign === 'left', t('text_left')) + fld.bool('showLabels', p.showLabels !== false, t('labels')) +
          (p.showLabels !== false ? F(t('label_size'), fld.range('labelSize', p.labelSize || 11, 6, 40, 1, 'px')) + F(t('label_color'), fld.color('labelColor', p.labelColor || 'rgba(255,255,255,.78)', true)) + fld.bool('labelUpper', p.labelUpper !== false, t('upper')) : '') +
          cardFields(p))) +
      '<div class="gt" style="margin-top:12px">' + t('g_text') + '</div>' + textFields(p, { noAlign: true, colorKey: 'textColor', color2Key: 'textColor2', colorLabel: t('text_color') });
    case 'brawlers': return F(t('br_src'), fld.seg('source', p.source || 'recent', [['recent', t('br_recent')], ['top', t('br_top')]]), true) +
      F(t('count'), fld.range('count', p.count || 3, 1, 6, 1)) + F(t('br_layout'), fld.seg('layout', p.layout || 'cols', [['cols', t('bl_cols')], ['tiles', t('bl_tiles')], ['rows', t('bl_rows')]])) +
      F(t('b_style'), fld.seg('style', p.style || 'borderless', [['borderless', t('b_borderless')], ['portrait', t('b_portrait')]])) +
      more('look', t('more_look'), F(t('gap'), fld.range('gap', p.gap == null ? 8 : p.gap, 0, 40, 1, 'px')) +
      fld.bool('showMax', p.showMax !== false, t('show_max')) + (p.showMax !== false && p.layout !== 'cols' ? F(t('rec_text'), fld.text('maxText', p.maxText || '', S.lang === 'en' ? 'best {max}' : 'рекорд {max}')) : '') +
      fld.bool('showPrestige', p.showPrestige !== false, t('prestige')) + fld.bool('showPower', p.showPower, t('show_power')) + F(t('size') + ' 2', fld.range('subSize', p.subSize || Math.round((p.size || 15) * 0.66), 6, 40, 1, 'px')) +
      cardFields(p)) + '<div class="gt" style="margin-top:12px">' + t('g_text') + '</div>' + textFields(p, { noAlign: true, colorKey: 'textColor', color2Key: 'textColor2', colorLabel: t('text_color') });
    case 'brawler': case 'avatar': case 'image':
      return (e.type === 'brawler' ? F(t('b_style'), fld.seg('style', p.style || 'borderless', [['borderless', t('b_borderless')], ['portrait', t('b_portrait')]])) : '') +
        (e.type === 'image' ? F(t('src'), '<button class="btn small" id="pickImg">' + t('pick_file') + '</button>' + fld.text('src', /^data:/.test(p.src || '') ? '' : p.src || '', t('url_ph')), true) : '') +
        F(t('fit_m'), fld.seg('fit', p.fit || 'contain', [['contain', t('fit_contain')], ['cover', t('fit_cover')]])) +
        F(t('radius'), fld.range('radius', p.radius || 0, 0, 200, 1, 'px')) + F(t('frame'), fld.color('frame', p.frame || '', true, true)) +
        (p.frame ? F(t('frame_w'), fld.range('frameWidth', p.frameWidth == null ? 3 : p.frameWidth, 1, 20, 1, 'px')) : '') + fld.bool('shadow', p.shadow, t('shadow'));
    case 'rankup': return '<p class="hint" style="margin-top:0">' + t('rankup_hint') + '</p>' + F(t('title'), fld.text('title', p.title || '', BOR.WORDS[cur().lang || 'uk'].newRank)) +
      F(t('font'), fld.font('font', p.font || 'Lilita One')) + F(t('size'), fld.range('size', p.size || 30, 10, 90, 1, 'px')) +
      F(t('radius'), fld.range('radius', p.radius == null ? 22 : p.radius, 0, 80, 1, 'px')) + '<button class="btn small" id="prevRankup">' + IC('play') + t('preview') + '</button>';
    case 'fame': return '<p class="hint" style="margin-top:0">' + t('fame_hint') + '</p>' + fld.bool('glow', p.glow !== false, t('glow'));
    case 'report': return '<p class="hint" style="margin-top:0">' + t('report_hint') + '</p>' + fld.bool('always', !!p.always, t('report_always')) +
      (p.always ? '' : F(t('report_sec'), fld.range('sec', p.sec || 12, 4, 60, 1, ' s'))) + F(t('font'), fld.font('font', p.font || 'Lilita One')) +
      F(t('radius'), fld.range('radius', p.radius == null ? 22 : p.radius, 0, 60, 1, 'px'));
    case 'streak': return '<p class="hint" style="margin-top:0">' + t('streak_hint') + '</p>' +
      F(t('mode'), fld.seg('mode', p.mode || 'ranked', [['ranked', t('m_ranked')], ['trophies', t('m_trophies')], ['all', t('m_all')]])) +
      F(t('streak_min'), fld.range('min', p.min == null ? 2 : p.min, 1, 5, 1)) +
      fld.bool('showWin', p.showWin !== false, t('streak_win')) + fld.bool('showLoss', p.showLoss !== false, t('streak_loss')) +
      F(t('streak_wt'), fld.text('winText', p.winText || '')) + F(t('streak_lt'), fld.text('lossText', p.lossText || '')) +
      F(t('streak_lc'), fld.color('lossColor', p.lossColor || '#ff6b6b', true)) +
      textFields(p, { colorKey: 'winColor', color2Key: 'winColor2', colorLabel: t('streak_wc') });
  }
  return '';
}
function cardFields(p) {
  return fld.bool('card', p.card !== false, t('card')) + (p.card !== false ? F(t('card_c'), fld.color('cardColor', p.cardColor || 'rgba(0,0,0,.32)', true)) +
    F(t('card_b'), fld.color('cardBorder', p.cardBorder || 'rgba(0,0,0,.55)', true)) + F(t('radius'), fld.range('radius', p.radius == null ? 12 : p.radius, 0, 60, 1, 'px')) : '');
}
// Checklist of profile items: on/off, order and own label.
function itemsField(p) {
  const on = (Array.isArray(p.items) ? p.items : BOR.STAT_DEFAULT).slice();
  const all = on.concat(BOR.STAT_ITEMS.map(x => x[0]).filter(k => !on.includes(k)));
  const labels = p.labels || {};
  return '<div class="field" style="margin-bottom:10px"><label>' + t('items') + '</label><span class="hint">' + t('items_hint') + '</span><div class="items">' + all.map(k => {
    const it = BOR.STAT_ITEMS.find(x => x[0] === k), dflt = S.lang === 'en' ? it[3] : it[2], i = on.indexOf(k);
    return '<div class="item' + (i < 0 ? ' off' : '') + '" data-item="' + k + '"><input type="checkbox"' + (i >= 0 ? ' checked' : '') + '>' +
      '<input class="input" data-lbl value="' + esc(labels[k] != null ? labels[k] : '') + '" placeholder="' + esc(dflt) + '">' +
      (i >= 0 ? '<button class="btn small icon" data-mv="-1"' + (i === 0 ? ' disabled' : '') + '>↑</button><button class="btn small icon" data-mv="1"' + (i === on.length - 1 ? ' disabled' : '') + '>↓</button>' : '') + '</div>';
  }).join('') + '</div></div>';
}
function rankIcField(p) {
  return F(t('rank_ic'), fld.seg('rankIcon', p.rankIcon || '', [['', t('ri_none')], ['current', t('ri_cur')], ['best', t('ri_best')]])) +
    (p.rankIcon ? F(t('ri_size'), fld.range('riSize', p.riSize == null ? 1.25 : p.riSize, 0.8, 3, 0.05)) : '');
}
function alignRow() {
  return '<div class="row" style="gap:4px;margin-bottom:10px">' + [['l', 'alL'], ['c', 'alC'], ['r', 'alR'], ['t', 'alT'], ['m', 'alM'], ['b', 'alB']]
    .map(([k, i]) => '<button class="btn small icon ghost" data-al="' + k + '" title="' + t('align_canvas') + '">' + IC(i) + '</button>').join('') + '</div>';
}
function orderRow() {
  return '<div class="row" style="gap:4px">' + [['top', 'zTop', 'to_front'], ['up', 'zUp', 'front'], ['down', 'zDown', 'back'], ['bottom', 'zBottom', 'to_back']]
    .map(([k, i, l]) => '<button class="btn small icon" data-z="' + k + '" title="' + t(l) + '">' + IC(i) + '</button>').join('') + '</div>';
}
// A folded part of the properties; it remembers whether it was open.
function more(id, title, body) { return '<details class="more" data-more="' + id + '"' + (S.more[id] ? ' open' : '') + '><summary>' + title + '</summary>' + body + '</details>'; }
function elFields(e) {
  const pos = '<div class="quad">' + ['x', 'y', 'w', 'h'].map(k => '<label>' + k.toUpperCase() + '<input type="number" data-e="' + k + '" value="' + Math.round(e[k]) + '"></label>').join('') + '</div>';
  const fx = F(t('rot'), '<div class="rng"><input type="range" data-e="rot" min="-180" max="180" value="' + (e.rot || 0) + '"><span data-showe="rot">' + (e.rot || 0) + '°</span></div>') +
    F(t('opacity'), '<div class="rng"><input type="range" data-e="opacity" min="0" max="1" step="0.02" value="' + (e.opacity == null ? 1 : e.opacity) + '"><span data-showe="opacity">' + Math.round((e.opacity == null ? 1 : e.opacity) * 100) + '%</span></div>') +
    F(t('fx'), '<select class="input" data-e="fx">' + [['', 'fx_none'], ['soft', 'fx_soft'], ['hard', 'fx_hard'], ['glow', 'fx_glow']].map(([v, k]) => '<option value="' + v + '"' + ((e.fx || '') === v ? ' selected' : '') + '>' + t(k) + '</option>').join('') + '</select>') +
    (e.fx === 'glow' ? F(t('fx_c'), '<div data-ecolor="fxColor">' + fld.color('fxColor', e.fxColor || 'rank', true) + '</div>') + F(t('fx_s'), erange('fxSize', e.fxSize == null ? 12 : e.fxSize, 1, 60, 1, 'px')) : '') +
    F(t('bright'), erange('bright', e.bright == null ? 100 : e.bright, 0, 250, 1, '%')) + F(t('sat'), erange('sat', e.sat == null ? 100 : e.sat, 0, 300, 1, '%')) +
    F(t('hue'), erange('hue', e.hue || 0, -180, 180, 1, '°')) + F(t('blur'), erange('blur', e.blur || 0, 0, 20, 0.5, 'px')) +
    F(t('blend'), '<select class="input" data-e="blend">' + ['normal', 'screen', 'multiply', 'overlay', 'lighten', 'color-dodge'].map(v => '<option' + ((e.blend || 'normal') === v ? ' selected' : '') + '>' + v + '</option>').join('') + '</select>') +
    '<label class="switch" style="margin:0 0 8px"><input type="checkbox" data-e="flip"' + (e.flip ? ' checked' : '') + '><span class="sw"></span><span>' + t('flip') + '</span></label>';
  const anim = F(t('anim_in'), '<select class="input" data-e="anim">' + ['none', 'pop', 'fade', 'slideUp', 'slideLeft', 'zoom'].map(v => '<option value="' + v + '"' + ((e.anim || 'none') === v ? ' selected' : '') + '>' + t('a_' + v) + '</option>').join('') + '</select>') +
    F(t('delay'), erange('delay', e.delay || 0, 0, 3, 0.05, 's')) +
    F(t('loop'), '<select class="input" data-e="loop">' + ['none', 'bob', 'pulse', 'float'].map(v => '<option value="' + v + '"' + ((e.loop || 'none') === v ? ' selected' : '') + '>' + t('l_' + v) + '</option>').join('') + '</select>');
  return '<div class="group"><div class="ehead"><span class="lic">' + IC(e.type) + '</span><input class="input grow" data-e="name" value="' + esc(e.name || '') + '" style="width:auto"></div>' +
    '<div class="row" style="gap:6px;margin-bottom:8px"><button class="btn small grow" id="dupEl" title="Ctrl+D">' + IC('copy') + t('dup_btn') + '</button><button class="btn small danger grow" id="delEl" title="Delete">' + IC('trash') + t('del_btn') + '</button></div>' +
    (e.grp ? '<div class="row" style="margin-bottom:4px"><span class="hint grow">' + t('in_grp') + (e.gname ? ' «' + esc(e.gname) + '»' : '') + '</span><button class="btn small" id="toGrp">' + IC('group') + t('sel_grp') + '</button></div>' : '') +
    '</div><div class="group"><div class="gt">' + t('el_settings') + '</div>' + typeFields(e) + '</div>' +
    more('pos', t('pos_more'), pos + alignRow() + orderRow()) + more('fx', t('g_fx'), fx) + more('anim', t('g_anim'), anim);
}
function erange(k, v, min, max, step, unit) { return '<div class="rng"><input type="range" data-e="' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"><span data-showe="' + k + '">' + v + unit + '</span></div>'; }

function groupFields(els) {
  const b = bboxOf(els), name = els[0].gname || t('grp');
  return '<div class="group"><div class="ehead"><span class="lic">' + IC('group') + '</span><b class="grow" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(name) + '</b>' +
    '<span class="tag">' + t('grp_n', { n: els.length }) + '</span>' +
    '<button class="btn small icon" id="dupEl" title="' + t('dup_el') + ' (Ctrl+D)">' + IC('copy') + '</button><button class="btn small icon danger" id="delEl" title="' + t('del_el') + ' (Delete)">' + IC('trash') + '</button></div>' +
    '<p class="hint" style="margin:0 0 4px">' + t('grp_hint') + '</p></div>' +
    '<div class="group"><div class="gt">' + t('g_pos') + '</div><div class="quad">' + ['x', 'y', 'w', 'h'].map(k => '<label>' + k.toUpperCase() + '<input type="number" data-g="' + k + '" value="' + Math.round(b[k]) + '"></label>').join('') + '</div>' + alignRow() + '</div>' +
    '<div class="group"><div class="gt">' + t('order_t') + '</div>' + orderRow() + '<div class="row" style="margin-top:12px"><button class="btn small" id="ungrp">' + IC('ungroup') + t('ungroup') + '</button></div></div>';
}

function overlayFields(o) {
  const sz = BOR.outSize(o), k = BOR.outScale(o);
  return '<div class="tip">' + t('click_tip') + '</div><div class="group">' +
    F(t('size_wh'), '<div class="quad"><label>W<input type="number" data-o="w" value="' + o.w + '" min="20" max="4000"></label><label>H<input type="number" data-o="h" value="' + o.h + '" min="20" max="4000"></label></div>', true) +
    F(t('obs_link'), '<div class="link"><code>' + esc(obsLink(o)) + '</code><button class="btn small icon" id="cpy" title="' + t('copy') + '">' + IC('copy') + '</button></div>' +
      '<span class="outsize" id="outSz">' + t('in_obs', { w: '<b>' + sz.w + '</b>', h: '<b>' + sz.h + '</b>' }) + '</span>', true) +
    F(t('size_obs'), fld.seg('scale', String(k), SCALES.map(v => [String(v), v + '×'])).replace('data-seg="scale"', 'id="ovScale"'), true) + '</div>' +
    more('ovx', t('adv'), F(t('ov_lang'), '<div class="seg" id="ovLang"><button data-v="uk" class="' + (o.lang !== 'en' ? 'on' : '') + '">UA</button><button data-v="en" class="' + (o.lang === 'en' ? 'on' : '') + '">EN</button></div>') +
      '<label class="switch"><input type="checkbox" id="ovDemo"' + (o.demoInObs ? ' checked' : '') + '><span class="sw"></span><span>' + t('ov_demo') + '</span></label>') +
    more('ovo', t('other'), '<div class="col"><button class="btn small" id="oDup">' + IC('copy') + t('dup') + '</button><button class="btn small" id="oTpl">' + IC('star') + t('as_tpl') + '</button>' +
      (presetOf(o) ? '<button class="btn small" id="oReset">' + IC('refresh') + t('reset_tpl') + '</button>' : '') + '<button class="btn small danger" id="oDel">' + IC('trash') + t('del') + '</button></div>') +
    more('keys', t('keys_t'), '<p class="hint" style="margin-top:0">' + t('keys') + '</p>');
}

function renderProps() {
  const box = $('#props'), o = cur(); if (!box || !o) return;
  const keep = box.scrollTop, els = selEls();
  const g = isG(S.sel) && els.length;
  if (S.sel && !els.length) S.sel = null;
  const e = selEl();
  $('#propsTitle').textContent = g ? t('grp') : e ? t('props') : t('overlay');
  box.innerHTML = g ? groupFields(els) : e ? elFields(e) : overlayFields(o);
  if (g) bindGroupProps(box, els); else if (e) bindElProps(box, e); else bindOverlayProps(box, o);
  $$('[data-more]', box).forEach(d => d.ontoggle = () => { S.more[d.dataset.more] = d.open; });
  box.scrollTop = keep;
}
function updatePosFields() {
  const box = $('#props'); if (!box) return;
  if (isG(S.sel)) {
    const els = selEls(); if (!els.length) return;
    const b = bboxOf(els);
    ['x', 'y', 'w', 'h'].forEach(k => { const i = $('[data-g="' + k + '"]', box); if (i && document.activeElement !== i) i.value = Math.round(b[k]); });
    return;
  }
  const e = selEl(); if (!e) return;
  ['x', 'y', 'w', 'h'].forEach(k => { const i = $('[data-e="' + k + '"]', box); if (i && document.activeElement !== i) i.value = Math.round(e[k]); });
}
function alignTo(els, a) {
  const o = cur(), b = bboxOf(els);
  let sx = 0, sy = 0;
  if (a === 'l') sx = -b.x; if (a === 'c') sx = Math.round((o.w - b.w) / 2) - b.x; if (a === 'r') sx = o.w - b.w - b.x;
  if (a === 't') sy = -b.y; if (a === 'm') sy = Math.round((o.h - b.h) / 2) - b.y; if (a === 'b') sy = o.h - b.h - b.y;
  change(() => els.forEach(e => { e.x = Math.round(e.x + sx); e.y = Math.round(e.y + sy); }));
  updatePosFields();
}

function bindOverlayProps(box, o) {
  const outLine = () => { const s = BOR.outSize(o); $('#outSz', box).innerHTML = t('in_obs', { w: '<b>' + s.w + '</b>', h: '<b>' + s.h + '</b>' }); };
  $$('[data-o]', box).forEach(inp => inp.oninput = () => {
    const k = inp.dataset.o;
    const v = clamp(Math.round(+inp.value || 0), 20, 4000);
    change(() => { o[k] = v; }, 'osize'); layoutCanvas(); outLine();
  });
  $$('#ovScale button', box).forEach(b => b.onclick = () => {
    const v = +b.dataset.v;
    change(() => { if (v === 1) delete o.scale; else o.scale = v; });
    $$('#ovScale button', box).forEach(x => x.classList.toggle('on', x === b)); outLine();
  });
  $$('#ovLang button', box).forEach(b => b.onclick = () => { change(() => { o.lang = b.dataset.v; }); renderProps(); });
  $('#ovDemo', box).onchange = ev => change(() => { o.demoInObs = ev.target.checked; });
  $('#cpy', box).onclick = () => copyText(obsLink(o), t('copied_obs'));
  $('#oDup', box).onclick = async () => { await flush(); const c = await cardAction('dup', o); if (c) openInWorkshop(c.id); };
  $('#oTpl', box).onclick = async () => { await flush(); await cardAction('tpl', o); };
  if ($('#oReset', box)) $('#oReset', box).onclick = () => { change(() => { resetToPreset(o); }); S.sel = null; layoutCanvas(); renderProps(); toast(t('reset_tpl_ws')); };
  $('#oDel', box).onclick = () => cardAction('del', o);
}
function bindGroupProps(box, els) {
  $$('[data-g]', box).forEach(inp => inp.onchange = () => {
    const v = +inp.value, k = inp.dataset.g; if (!isFinite(v)) return;
    const b0 = bboxOf(els), snaps = els.map(snapOf);
    if (k === 'x' || k === 'y') change(() => snaps.forEach(s => { s.e[k] = Math.round(s[k] + v - b0[k]); }));
    else {
      const f = Math.max(6, v) / b0[k];
      change(() => fitInto(snaps, b0, { x: b0.x, y: b0.y, w: b0.w * f, h: b0.h * f }, f));
    }
    updatePosFields();
  });
  $$('[data-al]', box).forEach(b => b.onclick = () => alignTo(els, b.dataset.al));
  $$('[data-z]', box).forEach(b => b.onclick = () => moveZ(els, b.dataset.z));
  $('#dupEl', box).onclick = duplicate;
  $('#delEl', box).onclick = removeSel;
  $('#ungrp', box).onclick = () => ungroup(els[0].grp);
}

function bindElProps(box, e) {
  // element-level fields (position, effects, animation)
  $$('[data-e]', box).forEach(inp => {
    const k = inp.dataset.e;
    const ev = inp.type === 'checkbox' || inp.tagName === 'SELECT' ? 'onchange' : 'oninput';
    inp[ev] = () => {
      let v = inp.type === 'checkbox' ? inp.checked : inp.value;
      if (['x', 'y', 'w', 'h', 'rot', 'opacity', 'bright', 'sat', 'hue', 'blur', 'delay', 'fxSize'].includes(k)) {
        v = +v; if (!isFinite(v)) return;
        if (k === 'w' || k === 'h') v = Math.max(4, v);
      }
      if (k === 'name') v = String(v).slice(0, 50);
      change(() => { e[k] = v; }, 'e:' + e.id + ':' + k);
      const show = $('[data-showe="' + k + '"]', box);
      if (show) show.textContent = k === 'opacity' ? Math.round(v * 100) + '%' : v + (k === 'rot' || k === 'hue' ? '°' : k === 'delay' ? 's' : ['bright', 'sat'].includes(k) ? '%' : k === 'blur' || k === 'fxSize' ? 'px' : '');
      if (k === 'fx') renderProps();
      if (k === 'anim' && v !== 'none') replayAnim(e);
    };
  });
  // type-specific fields (e.p)
  const setP = (k, v, rerender) => { change(() => { e.p = e.p || {}; if (v === '' || v == null) delete e.p[k]; else e.p[k] = v; }, 'p:' + e.id + ':' + k); if (rerender) renderProps(); };
  const RERENDER = ['score', 'rankIcon', 'style', 'tone', 'which', 'source', 'gradient', 'glow', 'shadow', 'showLabel', 'showText', 'outline', 'frame', 'fire', 'show', 'layout', 'showMax', 'showLabels', 'card'];
  $$('[data-k]', box).forEach(inp => {
    const k = inp.dataset.k, kind = inp.dataset.kind;
    const ev = kind === 'bool' || inp.tagName === 'SELECT' ? 'onchange' : 'oninput';
    inp[ev] = () => {
      let v = kind === 'bool' ? inp.checked : inp.value;
      if (kind === 'num') { v = +v; if (!isFinite(v)) return; const sh = $('[data-show="' + k + '"]', box); if (sh) sh.textContent = v + (inp.type === 'range' && !['count', 'opacity', 'fireSize', 'deltaSize', 'riSize', 'min', 'scoreSize'].includes(k) ? 'px' : ''); }
      if ((k === 'weight' && v !== '') || k === 'cols') v = +v;
      const needs = RERENDER.includes(k) && (kind === 'bool' || (k === 'outline' && (v > 0) !== (e.p.outline > 0)));
      setP(k, v, needs);
    };
  });
  $$('[data-seg]', box).forEach(seg => seg.querySelectorAll('button').forEach(b => b.onclick = () => {
    seg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    setP(seg.dataset.seg, b.dataset.v, RERENDER.includes(seg.dataset.seg));
  }));
  $$('[data-color]', box).forEach(row => {
    const k = row.dataset.color, target = row.closest('[data-ecolor]') ? 'e' : 'p';
    const set = (v, quiet) => {
      if (target === 'e') change(() => { e[k] = v; }, 'e:' + e.id + ':' + k);
      else setP(k, v, k === 'frame' && !!v !== !!(e.p && e.p.frame));
      if (quiet) return;
      row.querySelectorAll('[data-cv]').forEach(x => x.classList.toggle('on', x.dataset.cv === v));
      row.querySelector('[data-ctext]').value = v;
      if (/^#/.test(v)) row.querySelector('input[type=color]').value = toHex(v);
    };
    row.querySelectorAll('[data-cv]').forEach(b => b.onclick = () => set(b.dataset.cv));
    row.querySelector('input[type=color]').oninput = ev => set(ev.target.value);
    row.querySelector('[data-ctext]').onchange = ev => set(ev.target.value.trim());
  });
  $$('[data-tok]', box).forEach(b => b.onclick = () => {
    const ta = $('[data-k="' + b.dataset.for + '"]', box), tok = '{' + b.dataset.tok + '}';
    const s = ta.selectionStart == null ? ta.value.length : ta.selectionStart, en = ta.selectionEnd == null ? s : ta.selectionEnd;
    ta.value = ta.value.slice(0, s) + tok + ta.value.slice(en);
    ta.focus(); ta.selectionStart = ta.selectionEnd = s + tok.length;
    ta.oninput();
  });
  $$('.items .item', box).forEach(row => {
    const k = row.dataset.item;
    const cur = () => (Array.isArray(e.p.items) ? e.p.items : BOR.STAT_DEFAULT).slice();
    row.querySelector('input[type=checkbox]').onchange = ev => {
      const list = cur().filter(x => x !== k);
      if (ev.target.checked) list.push(k);
      setP('items', list, true);
    };
    row.querySelector('[data-lbl]').oninput = ev => {
      const lb = Object.assign({}, e.p.labels || {});
      if (ev.target.value) lb[k] = ev.target.value.slice(0, 40); else delete lb[k];
      setP('labels', lb);
    };
    row.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => {
      const list = cur(), i = list.indexOf(k), j = i + +b.dataset.mv;
      if (i < 0 || j < 0 || j >= list.length) return;
      list.splice(i, 1); list.splice(j, 0, k); setP('items', list, true);
    });
  });
  const tl = $('[data-k="textLeft"]', box);
  if (tl) tl.onchange = () => setP('textAlign', tl.checked ? 'left' : '', false);
  $$('[data-al]', box).forEach(b => b.onclick = () => alignTo([e], b.dataset.al));
  $$('[data-z]', box).forEach(b => b.onclick = () => moveZ([e], b.dataset.z));
  $('#dupEl', box).onclick = duplicate;
  $('#delEl', box).onclick = removeSel;
  if ($('#toGrp', box)) $('#toGrp', box).onclick = () => select('g:' + e.grp);
  const pick = $('#pickImg', box);
  if (pick) pick.onclick = () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/png,image/jpeg,image/gif,image/webp,image/svg+xml';
    inp.onchange = () => {
      const f = inp.files[0]; if (!f) return;
      if (f.size > 4 * 1024 * 1024) return toast(t('img_big'));
      const r = new FileReader(); r.onload = () => setP('src', r.result, true); r.readAsDataURL(f);
    };
    inp.click();
  };
  const pr = $('#prevRankup', box);
  if (pr) pr.onclick = () => BOR.previewRankup($('#scaler'), cur(), previewData(), e.id);
}
// Shows the entrance animation once on the canvas after choosing it.
function replayAnim(e) {
  const n = $('#scaler [data-id="' + e.id + '"] > .in'); if (!n) return;
  n.className = 'in'; void n.offsetWidth; n.className = 'in bo-a-' + e.anim;
  n.style.animationDelay = '0s';
  setTimeout(() => { n.className = 'in'; }, 1200);
}

// ----- keyboard -----
document.addEventListener('keydown', ev => {
  if (S.view !== 'ws' || document.querySelector('.modal-bg')) return;
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  const ctrl = ev.ctrlKey || ev.metaKey, k = ev.key.toLowerCase();
  if (ctrl && k === 'z' && !ev.shiftKey && !typing) { ev.preventDefault(); undo(); return; }
  if (ctrl && (k === 'y' || (k === 'z' && ev.shiftKey)) && !typing) { ev.preventDefault(); redo(); return; }
  if (ctrl && k === 's') { ev.preventDefault(); flush(); return; }
  if (typing) return;
  const els = selEls();
  if (ctrl && k === 'c' && els.length) { S.clip = { els: clone(els), grp: isG(S.sel) }; return; }
  if (ctrl && k === 'v' && S.clip) {
    const g = S.clip.grp && S.clip.els.length > 1 ? uid('g') : '';
    const cs = S.clip.els.map(e => { const c = clone(e); c.id = uid('e'); c.x += 12; c.y += 12; if (g) c.grp = g; else { delete c.grp; delete c.gname; } return c; });
    change(o => { o.els.push(...cs); }); select(g ? 'g:' + g : cs[0].id); return;
  }
  if (!els.length) return;
  if (ctrl && k === 'd') { ev.preventDefault(); duplicate(); return; }
  if (k === 'delete' || k === 'backspace') { ev.preventDefault(); removeSel(); return; }
  if (k === 'escape') { select(null); return; }
  const step = ev.shiftKey ? 10 : 1, mv = { arrowleft: [-step, 0], arrowright: [step, 0], arrowup: [0, -step], arrowdown: [0, step] }[k];
  const free = els.filter(e => !e.locked);
  if (mv && free.length) { ev.preventDefault(); change(() => free.forEach(e => { e.x += mv[0]; e.y += mv[1]; }), 'key:' + S.sel); updatePosFields(); drawSel(); }
});
window.addEventListener('beforeunload', () => { if (S.dirty.size) flush(); });

// ===================== start =====================
async function addPreset(p) {
  const o = clone(p.layout);
  o.id = uid(); o.name = freeName(p.name); o.group = p.group; o.preset = p.key; o.lang = S.lang; o.demoInObs = false; o.template = false;
  await putNow(o); S.overlays.push(o);
}
async function seed() {
  // first start: the five ready overlays, so each has its OBS link right away
  for (const p of PRESETS(S.lang).filter(x => x.group && !x.mini)) await addPreset(p);
  await api('POST', '/api/settings', { seeded: true, tidied: true, restored: true, fixed140: true });
  S.server.settings.fixed140 = true;
}
// Once (1.2.6): the old 1.1 overlays that 1.2 moved to the archive come back to the list.
async function restoreOld() {
  const keys = PRESETS(S.lang).map(p => p.key);
  for (const o of overlays().filter(o => o.archived && o.preset && !keys.includes(o.preset))) { delete o.archived; await putNow(o); }
  await api('POST', '/api/settings', { restored: true });
  S.server.settings.restored = true;
}
// Once, after updating from 1.1: the many old ready overlays that were never changed go to the archive
// (their OBS links keep working). The four most used ones get the new look under the same link.
const OLD_TO_NEW = { ranked1: 'ranked', trophies2: 'trophies', profile1: 'profile', stream1: 'stream' };
async function tidyUp() {
  const presets = PRESETS(S.lang), keys = presets.map(p => p.key);
  const old = overlays().filter(o => o.preset && !keys.includes(o.preset));
  if (old.length) {
    const t0 = Math.min(...old.map(o => o.updated || 0));
    for (const o of old) {
      if (o.updated && o.updated > t0 + 30000) continue; // changed by hand: stays as it is
      const to = OLD_TO_NEW[o.preset], p = to && !S.overlays.some(x => x.preset === to) && presets.find(x => x.key === to);
      if (p) {
        const L = clone(p.layout);
        o.w = L.w; o.h = L.h; o.els = L.els; o.preset = p.key; o.group = p.group;
        if (/^(Ranked|Trophies|Mini-Profile|Stream) \d$/.test(o.name)) o.name = freeName(p.name);
      } else o.archived = true;
      await putNow(o);
    }
    const mix = presets.find(x => x.key === 'mix');
    if (mix && !S.overlays.some(o => o.preset === 'mix')) await addPreset(mix);
  }
  await api('POST', '/api/settings', { tidied: true });
  S.server.settings.tidied = true;
}
// Once (1.4.0): saved overlays get this version's fixes, without touching anything else.
// Ranked: no bobbing rank icon, the next rank shown in full colour, 5 readable battle log tiles.
// Everywhere: "this session" instead of "this stream"; the stopwatch symbol goes; the game's font that
// an earlier build put on small texts goes back to the template's font. The old upright Ranked gets the new layout.
function fixText(t, en) {
  return typeof t !== 'string' ? t : t.replace(/за стрім(?![а-яіїєґ])/gi, 'за сесію').replace(/this stream\b/gi, 'this session')
    .replace(/^СТРІМ СЬОГОДНІ$/, 'ЦЯ СЕСІЯ').replace(/^THIS STREAM$/, 'THIS SESSION').replace(/^⏱\s*\{timeStream\}$/, en ? '{timeStream} in matches' : '{timeStream} у матчах');
}
async function fix140() {
  for (const o of overlays()) {
    const before = JSON.stringify(o), p = presetOf(o), ranked = o.preset === 'ranked' || o.preset === 'vertical';
    const els = Array.isArray(o.els) ? o.els : [];
    if (p && o.preset === 'vertical' && els.some(e => e.type === 'text' && e.p && e.p.text === '›' && e.x === 164 && e.y === 136)) {
      const L = clone(p.layout); o.w = L.w; o.h = L.h; o.els = L.els;
    } else {
      for (const e of els) {
        if (!e || !e.p) continue;
        if (e.p.text != null) e.p.text = fixText(e.p.text, o.lang === 'en');
        if (typeof e.name === 'string') e.name = e.name.replace('за стрім', 'за сесію').replace('this stream', 'this session');
        if (!ranked) continue;
        if (e.type === 'rankIcon') { if (e.loop === 'bob') e.loop = 'none'; if (e.p.which === 'next' && e.p.dim) e.p.dim = false; }
        if (e.type === 'games' && e.p.count === 10 && e.p.gap === 9.1) { Object.assign(e, { x: 28, y: 232, w: 292, h: 42 }); Object.assign(e.p, { count: 5, size: 11, upper: true, spacing: 1, gap: 7 });
          const best = els.find(x => x.type === 'chip' && x.x === 314 && x.y === 238 && x.w === 152); if (best) Object.assign(best, { x: 328, w: 138 }); }
        const twin = p && p.layout.els.find(x => x.id === e.id && x.type === e.type);
        if (twin && twin.p.font === 'Rubik' && e.p.font === 'Lilita One') { e.p.font = 'Rubik'; if (twin.p.weight) e.p.weight = twin.p.weight; }
      }
    }
    if (JSON.stringify(o) !== before) await putNow(o);
  }
  await api('POST', '/api/settings', { fixed140: true });
  S.server.settings.fixed140 = true;
}
// Says on the start screen what is being loaded right now.
function splash(uk, en) { const el = $('#splashText'); if (el) el.textContent = S.lang === 'en' ? en : uk; }
function splashDone() { const el = $('#splash'); if (!el) return; el.classList.add('out'); setTimeout(() => el.remove(), 350); }
async function start() {
  splash('Читаю налаштування…', 'Reading your settings…');
  await loadState();
  splash('Завантажую твої оверлеї…', 'Loading your overlays…');
  await loadOverlays();
  splash('Завантажую дані з Brawl Stars…', 'Loading data from Brawl Stars…');
  // a slow game server must not keep the app closed: after 8 seconds it opens and the numbers arrive later
  await Promise.race([loadData(), new Promise(r => setTimeout(r, 8000))]);
  if (!S.server.settings.seeded && !S.overlays.length) await seed();
  else if (!S.server.settings.tidied) await tidyUp();
  if (S.server.settings.tidied && !S.server.settings.restored) await restoreOld();
  if (!S.server.settings.fixed140) await fix140();
  render();
  fetch('/api/update').then(r => r.json()).then(u => { if (u && u.newer) toast(t('upd_new', { v: u.latest }) + ' · ' + t('set_title')); }).catch(() => {});
  setInterval(async () => {
    await loadData(); refreshPill();
    if (S.view === 'ws') { const sel = $('#scaler'); if (sel && !S.demo) drawCanvas(); }
    if (S.view === 'home' && !document.querySelector('.modal-bg')) { if ($('#heroLoad') && !heroLoading()) renderHome(); else drawThumbs(); }
  }, 5000);
}
start().then(splashDone).catch(err => { document.body.innerHTML = '<pre style="color:#fff;padding:20px">' + esc(err && err.stack || err) + '</pre>'; });
// 1.3.1: 2-0 wins are marked with a small flame instead of a glow.
Object.assign(L.uk, { fire_on: 'Вогник на перемогах 2:0', fire_c: 'Колір вогника', fire_ic: 'Вогник зліва',
  fire_hint: 'Рейтинговий матч іде до двох перемог. Перемога 2:0 дає бонус до ело, і тоді тут з’являється напис 2:0 з вогником.' });
Object.assign(L.en, { fire_on: 'Flame on 2-0 wins', fire_c: 'Flame colour', fire_ic: 'Flame on the left',
  fire_hint: 'A ranked match is played to two round wins. A 2-0 win gives bonus Elo, and the 2-0 label with a flame appears here.' });
Object.assign(L.uk, { obs1: 'На «Мої оверлеї» натисни «Копіювати для OBS» під потрібним оверлеєм.',
  reset_all_none: 'Немає оверлеїв, створених із готових шаблонів. Створи їх із шаблонів на «Мої оверлеї».' });
Object.assign(L.en, { obs1: 'On “My overlays” press “Copy for OBS” under the overlay.',
  reset_all_none: 'No overlays were made from ready-made templates. Make one from a template on “My overlays”.' });Object.assign(L.uk, { use_now: 'Використати', added_copied: 'Додано. Посилання скопійовано, встав його в OBS', new_sub: '«Використати» — додати й одразу скопіювати посилання для OBS. «Змінити» — відкрити в майстерні.',
  tpls_built: 'Додати готовий віджет', tpls_built_hint: '«Використати» копіює посилання для OBS одразу.',
  t_record: 'Перемоги і поразки', d_record: 'Зелений і червоний лічильник', rec_style: 'Як показувати', rec_words: 'Словами', rec_icons: 'Значками', letters: 'Кружечок W / L на плитці' });
Object.assign(L.en, { use_now: 'Use it', added_copied: 'Added. The link is copied, paste it into OBS', new_sub: '“Use it” adds the widget and copies its OBS link. “Edit” opens it in the workshop.',
  tpls_built: 'Add a ready widget', tpls_built_hint: '“Use it” copies the OBS link right away.',
  t_record: 'Wins and losses', d_record: 'A green and a red counter', rec_style: 'How to show', rec_words: 'Words', rec_icons: 'Icons', letters: 'W / L circle on a tile' });
Object.assign(L.uk, { size_obs: 'Розмір в OBS', size_set: 'Тепер в OBS постав ширину {w} і висоту {h}' });
Object.assign(L.en, { size_obs: 'Size in OBS', size_set: 'Now set width {w} and height {h} in OBS' });
