/* Контроллер приложения: навигация, рендеринг билетов, допуска, памятки, поиск и прогресс */
(function () {
  var ALL_TICKETS = (window.TICKETS_KINEMATICS || []).concat(window.TICKETS_DYNAMICS || []);
  var REF = window.REFERENCE_DATA || { dopusk: [], formulas: [], checklist: [], algorithm: [] };
  var DIAGRAMS = window.DIAGRAMS || {};

  var STORAGE_STUDIED = 'physics9_studied_v1';
  var STORAGE_CHECKLIST = 'physics9_checklist_v1';
  var STORAGE_THEME = 'physics9_theme_v1';

  var state = {
    route: 'ticket-1',
    searchQuery: '',
    hideDopuskAnswers: false,
    studied: loadSet(STORAGE_STUDIED),
    checklist: loadSet(STORAGE_CHECKLIST)
  };

  var sidebar = document.getElementById('sidebar');
  var backdrop = document.getElementById('sidebar-backdrop');
  var sidebarNav = document.getElementById('sidebar-nav');
  var contentArea = document.getElementById('content-area');
  var searchInput = document.getElementById('search-input');
  var searchKbd = document.getElementById('search-kbd');
  var searchClear = document.getElementById('search-clear');
  var progressCount = document.getElementById('progress-count');
  var progressFill = document.getElementById('progress-fill');

  function loadSet(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return {};
      var arr = JSON.parse(raw);
      var map = {};
      if (Array.isArray(arr)) {
        arr.forEach(function (item) { map[item] = true; });
      }
      return map;
    } catch (e) {
      return {};
    }
  }

  function saveSet(key, map) {
    try {
      localStorage.setItem(key, JSON.stringify(Object.keys(map).filter(function (k) { return map[k]; })));
    } catch (e) {
      /* Игнорируем ограничения localStorage */
    }
  }

  function stripHtml(html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  /* ========================================================================
     Иконки (Lucide-стиль, 16px/18px, stroke-width 1.5)
     ======================================================================== */
  var ICONS = {
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    compass: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
    alert: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    tasks: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    list: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>',
    memo: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>',
    prev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>',
    next: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>'
  };

  /* ========================================================================
     Тема
     ======================================================================== */
  function initTheme() {
    var saved = '';
    try { saved = localStorage.getItem(STORAGE_THEME) || ''; } catch (e) {}
    applyTheme(saved === 'dark' ? 'dark' : 'light');

    document.getElementById('theme-btn').addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var next = isDark ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(STORAGE_THEME, next); } catch (e) {}
    });
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.getElementById('theme-icon-sun').style.display = 'none';
      document.getElementById('theme-icon-moon').style.display = 'block';
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.getElementById('theme-icon-sun').style.display = 'block';
      document.getElementById('theme-icon-moon').style.display = 'none';
    }
  }

  /* ========================================================================
     Сайдбар и прогресс
     ======================================================================== */
  function updateProgress() {
    var count = ALL_TICKETS.filter(function (t) { return !!state.studied[String(t.id)]; }).length;
    progressCount.textContent = count + ' / ' + ALL_TICKETS.length;
    var pct = ALL_TICKETS.length ? (count / ALL_TICKETS.length) : 0;
    progressFill.style.width = '100%';
    progressFill.style.transform = 'scaleX(' + pct.toFixed(3) + ')';
  }

  function renderSidebar() {
    var kin = ALL_TICKETS.filter(function (t) { return t.id <= 7; });
    var dyn = ALL_TICKETS.filter(function (t) { return t.id >= 8; });

    function ticketBtn(t) {
      var active = !state.searchQuery && state.route === 'ticket-' + t.id;
      var studied = !!state.studied[String(t.id)];
      return '<li><button type="button" class="nav-item' +
        (active ? ' active' : '') + (studied ? ' studied' : '') +
        '" data-route="ticket-' + t.id + '">' +
        '<span class="nav-num">' + pad2(t.id) + '</span>' +
        '<span class="nav-label">' + t.shortTitle + '</span>' +
        '<span class="nav-done-dot" title="Изучено"></span>' +
        '</button></li>';
    }

    var html = '' +
      '<div class="nav-group-label">Кинематика</div>' +
      '<ul class="nav-list">' + kin.map(ticketBtn).join('') + '</ul>' +
      '<div class="nav-group-label">Динамика</div>' +
      '<ul class="nav-list">' + dyn.map(ticketBtn).join('') + '</ul>' +
      '<div class="nav-group-label">Подготовка к зачёту</div>' +
      '<ul class="nav-list">' +
      '<li><button type="button" class="nav-item' + (!state.searchQuery && state.route === 'dopusk' ? ' active' : '') + '" data-route="dopusk">' +
      '<span class="nav-icon-box">' + ICONS.list + '</span>' +
      '<span class="nav-label">Вопросы допуска (64)</span>' +
      '</button></li>' +
      '<li><button type="button" class="nav-item' + (!state.searchQuery && state.route === 'memo' ? ' active' : '') + '" data-route="memo">' +
      '<span class="nav-icon-box">' + ICONS.memo + '</span>' +
      '<span class="nav-label">Памятка формул и чек-лист</span>' +
      '</button></li>' +
      '</ul>';

    sidebarNav.innerHTML = html;
    sidebarNav.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateTo(btn.getAttribute('data-route'));
        closeMobileMenu();
      });
    });
    updateProgress();
  }

  /* ========================================================================
     Рендер билета
     ======================================================================== */
  function renderTicket(id) {
    var t = ALL_TICKETS.find(function (item) { return item.id === id; });
    if (!t) {
      renderTicket(1);
      return;
    }

    var isStudied = !!state.studied[String(t.id)];
    var blocksHtml = t.blocks.map(function (b) {
      return '<article class="card">' +
        '<h3 class="card-title">' + escapeHtml(b.title) + '</h3>' +
        '<div class="card-body">' + b.body + '</div>' +
        '</article>';
    }).join('');

    var pitfallsHtml = t.pitfalls.map(function (p) {
      return '<li class="pitfall-item">' +
        '<span class="pitfall-icon" aria-hidden="true">' + ICONS.alert + '</span>' +
        '<span>' + p + '</span>' +
        '</li>';
    }).join('');

    var problemsHtml = t.problems.map(function (pr, idx) {
      return '<article class="problem-card">' +
        '<div class="problem-head">' +
        '<h3 class="problem-title">' + escapeHtml(pr.title) + '</h3>' +
        '<span class="problem-level ' + pr.levelClass + '">' + escapeHtml(pr.level) + '</span>' +
        '</div>' +
        '<p class="problem-statement">' + pr.statement + '</p>' +
        '<button type="button" class="problem-toggle" data-sol-idx="' + idx + '" aria-expanded="false">Показать решение</button>' +
        '<div class="problem-solution" id="sol-' + idx + '">' +
        '<div><strong>Решение:</strong> ' + pr.solution + '</div>' +
        '<div class="problem-answer">Ответ: ' + pr.answer + '</div>' +
        '<div class="problem-check"><strong>Проверка смысла:</strong> ' + pr.check + '</div>' +
        '</div>' +
        '</article>';
    }).join('');

    var prevTicket = t.id > 1 ? ALL_TICKETS[t.id - 2] : null;
    var nextTicket = t.id < ALL_TICKETS.length ? ALL_TICKETS[t.id] : null;

    var html = '<div class="view-enter">' +
      '<header class="ticket-header">' +
      '<div class="ticket-meta-row">' +
      '<div class="ticket-badges">' +
      '<span class="ticket-code">Билет ' + pad2(t.id) + '</span>' +
      '<span class="section-tag">' + escapeHtml(t.section) + '</span>' +
      '</div>' +
      '<button type="button" class="btn' + (isStudied ? ' btn-ok' : '') + '" id="study-toggle-btn">' +
      ICONS.check + '<span>' + (isStudied ? 'Билет изучен' : 'Отметить как изученный') + '</span>' +
      '</button>' +
      '</div>' +
      '<h1 class="ticket-title">' + escapeHtml(t.title) + '</h1>' +
      '<div class="official-prompt">' +
      '<div class="official-prompt-label">Вопрос к экзамену (список Лицея, зимняя сессия 2026–2027)</div>' +
      '<div class="official-prompt-text">' + escapeHtml(t.officialQuestion) + '</div>' +
      '</div>' +
      '<p class="goal-line"><strong>Что важно понять:</strong> ' + escapeHtml(t.goal) + '</p>' +
      '</header>' +

      '<div class="subnav-links">' +
      '<button type="button" class="subnav-link" data-jump="sec-theory">Теория и выводы</button>' +
      '<span class="subnav-sep" aria-hidden="true">·</span>' +
      '<button type="button" class="subnav-link" data-jump="sec-diagram">Схема</button>' +
      '<span class="subnav-sep" aria-hidden="true">·</span>' +
      '<button type="button" class="subnav-link" data-jump="sec-pitfalls">Частые ошибки</button>' +
      '<span class="subnav-sep" aria-hidden="true">·</span>' +
      '<button type="button" class="subnav-link" data-jump="sec-problems">Задачи (3)</button>' +
      '</div>' +

      '<section class="section-block" id="sec-theory">' +
      '<h2 class="section-heading">' + ICONS.book + '<span>Теория, определения и выводы</span></h2>' +
      '<div class="theory-grid">' + blocksHtml + '</div>' +
      '</section>' +

      '<section class="section-block" id="sec-diagram">' +
      '<h2 class="section-heading">' + ICONS.compass + '<span>Схема и наглядная модель</span></h2>' +
      '<div class="diagram-card" id="diagram-mount"></div>' +
      '</section>' +

      '<section class="section-block" id="sec-pitfalls">' +
      '<h2 class="section-heading">' + ICONS.alert + '<span>Типичные ошибки и тонкие случаи</span></h2>' +
      '<ul class="pitfalls-list">' + pitfallsHtml + '</ul>' +
      '</section>' +

      '<section class="section-block" id="sec-problems">' +
      '<h2 class="section-heading">' + ICONS.tasks + '<span>Задачи с решениями</span></h2>' +
      '<div class="problems-list">' + problemsHtml + '</div>' +
      '</section>' +

      '<nav class="ticket-footer-nav" aria-label="Переход между билетами">' +
      (prevTicket
        ? '<button type="button" class="btn" data-route="ticket-' + prevTicket.id + '">' + ICONS.prev + '<span>Билет ' + pad2(prevTicket.id) + ': ' + prevTicket.shortTitle + '</span></button>'
        : '<span></span>') +
      (nextTicket
        ? '<button type="button" class="btn btn-primary" data-route="ticket-' + nextTicket.id + '"><span>Билет ' + pad2(nextTicket.id) + ': ' + nextTicket.shortTitle + '</span>' + ICONS.next + '</button>'
        : '<button type="button" class="btn btn-primary" data-route="dopusk"><span>Перейти к вопросам допуска</span>' + ICONS.next + '</button>') +
      '</nav>' +
      '</div>';

    contentArea.innerHTML = html;

    // Монтируем SVG-схему
    var mount = document.getElementById('diagram-mount');
    if (mount && DIAGRAMS[t.id]) {
      DIAGRAMS[t.id](mount);
    }

    // Изучен / не изучен
    document.getElementById('study-toggle-btn').addEventListener('click', function () {
      var key = String(t.id);
      state.studied[key] = !state.studied[key];
      saveSet(STORAGE_STUDIED, state.studied);
      renderSidebar();
      renderTicket(t.id);
    });

    // Переход к секциям
    contentArea.querySelectorAll('.subnav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        var target = document.getElementById(link.getAttribute('data-jump'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Решения задач
    contentArea.querySelectorAll('.problem-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = btn.getAttribute('data-sol-idx');
        var box = document.getElementById('sol-' + idx);
        var open = box.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.textContent = open ? 'Скрыть решение' : 'Показать решение';
      });
    });

    // Нижняя навигация
    contentArea.querySelectorAll('[data-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateTo(btn.getAttribute('data-route'));
      });
    });
  }

  /* ========================================================================
     Рендер «Допуск (64 вопроса)»
     ======================================================================== */
  function renderDopusk() {
    var html = '<div class="view-enter">' +
      '<header class="ticket-header">' +
      '<div class="ticket-badges">' +
      '<span class="ticket-code">Допуск</span>' +
      '<span class="section-tag">64 обязательных вопроса</span>' +
      '</div>' +
      '<h1 class="ticket-title">Вопросы допуска к экзамену</h1>' +
      '<p class="goal-line">Все 64 определения и формулировки из лицейского списка допуска, включая заполненные пропуски и исправленные неточности.</p>' +
      '</header>' +

      '<div class="toolbar-bar">' +
      '<button type="button" class="btn' + (state.hideDopuskAnswers ? ' btn-primary' : '') + '" id="toggle-hide-ans">' +
      (state.hideDopuskAnswers ? 'Показать все ответы' : 'Режим самопроверки: скрыть ответы') +
      '</button>' +
      '<span class="section-tag">Всего вопросов: ' + REF.dopusk.length + '</span>' +
      '</div>' +

      '<div class="dopusk-list">' +
      REF.dopusk.map(function (item) {
        return '<article class="dopusk-item' + (state.hideDopuskAnswers ? ' answer-hidden' : '') + '">' +
          '<span class="dopusk-num">' + pad2(item.n) + '</span>' +
          '<div class="dopusk-content">' +
          '<div class="dopusk-q">' + item.q + '</div>' +
          '<div class="dopusk-a">' + item.a + '</div>' +
          '<button type="button" class="dopusk-reveal-btn">Показать ответ</button>' +
          '</div>' +
          '</article>';
      }).join('') +
      '</div>' +
      '</div>';

    contentArea.innerHTML = html;

    document.getElementById('toggle-hide-ans').addEventListener('click', function () {
      state.hideDopuskAnswers = !state.hideDopuskAnswers;
      renderDopusk();
    });

    contentArea.querySelectorAll('.dopusk-reveal-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.dopusk-item');
        if (card) card.classList.remove('answer-hidden');
      });
    });
  }

  /* ========================================================================
     Рендер «Памятка и чек-лист»
     ======================================================================== */
  function renderMemo() {
    var html = '<div class="view-enter">' +
      '<header class="ticket-header">' +
      '<div class="ticket-badges">' +
      '<span class="ticket-code">Памятка</span>' +
      '<span class="section-tag">Сводка перед экзаменом</span>' +
      '</div>' +
      '<h1 class="ticket-title">Сводная памятка формул и чек-лист</h1>' +
      '<p class="goal-line">Ключевые формулы механики, условия их применимости и пошаговый алгоритм решения расчётной задачи.</p>' +
      '</header>' +

      '<section class="section-block">' +
      '<h2 class="section-heading">' + ICONS.book + '<span>Сводная таблица формул</span></h2>' +
      '<div class="table-wrap"><table><thead><tr><th>Тема</th><th>Формула</th><th>Условия применимости</th></tr></thead><tbody>' +
      REF.formulas.map(function (row) {
        return '<tr><td><strong>' + escapeHtml(row.topic) + '</strong></td><td>' + row.formula + '</td><td>' + escapeHtml(row.cond) + '</td></tr>';
      }).join('') +
      '</tbody></table></div>' +
      '</section>' +

      '<section class="section-block">' +
      '<h2 class="section-heading">' + ICONS.check + '<span>Чек-лист перед экзаменом</span></h2>' +
      '<div class="checklist-list">' +
      REF.checklist.map(function (text, idx) {
        var checked = !!state.checklist[String(idx)];
        return '<label class="checklist-item' + (checked ? ' checked' : '') + '">' +
          '<input type="checkbox" data-chk="' + idx + '"' + (checked ? ' checked' : '') + '>' +
          '<span>' + text + '</span>' +
          '</label>';
      }).join('') +
      '</div>' +
      '</section>' +

      '<section class="section-block">' +
      '<h2 class="section-heading">' + ICONS.tasks + '<span>Как разбирать сложную задачу</span></h2>' +
      '<div class="card"><div class="card-body"><ol>' +
      REF.algorithm.map(function (step) {
        return '<li>' + escapeHtml(step) + '</li>';
      }).join('') +
      '</ol></div></div>' +
      '</section>' +
      '</div>';

    contentArea.innerHTML = html;

    contentArea.querySelectorAll('input[data-chk]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var key = inp.getAttribute('data-chk');
        state.checklist[key] = inp.checked;
        saveSet(STORAGE_CHECKLIST, state.checklist);
        inp.closest('.checklist-item').classList.toggle('checked', inp.checked);
      });
    });
  }

  /* ========================================================================
     Поиск по всему сайту (с поддержкой русских словоформ)
     ======================================================================== */
  var RU_ENDINGS_RE = /(иями|ями|ами|иях|ях|ах|ием|ией|его|ого|ему|ому|ими|ыми|иться|ться|ется|ится|ются|ятся|ий|ый|ой|ей|ая|яя|ое|ее|ие|ые|их|ых|ую|юю|ем|ом|им|ым|ам|ям|ов|ев|ия|ья|ию|ью|ии|ать|ять|ить|еть|уть|ет|ит|ут|ют|ят|ал|ял|ил|ел|ла|ло|ли|а|я|о|е|у|ю|ы|и|ь|й)$/;
  var WORD_RE = /[a-zA-Zа-яА-ЯёЁ0-9]+/g;
  var searchIndexCache = null;

  function normRu(str) {
    return String(str || '').toLowerCase().replace(/ё/g, 'е');
  }

  function stemRu(word) {
    var w = normRu(word);
    if (w.length < 4) return w;
    var m = w.match(RU_ENDINGS_RE);
    if (m && (w.length - m[0].length) >= 3) {
      return w.slice(0, w.length - m[0].length);
    }
    return w;
  }

  function tokenizeQuery(query) {
    var m = normRu(query).match(/[a-zа-я0-9]+/g) || [];
    return m.map(function (t) {
      return { norm: t, stem: stemRu(t) };
    });
  }

  function wordMatchesToken(wordNorm, wordStem, tok) {
    if (wordNorm.indexOf(tok.norm) !== -1) return true;
    if (tok.stem.length >= 3 && wordStem.indexOf(tok.stem) === 0) return true;
    return false;
  }

  function textWords(str) {
    var res = [];
    WORD_RE.lastIndex = 0;
    var m;
    while ((m = WORD_RE.exec(str)) !== null) {
      var raw = m[0];
      var norm = normRu(raw);
      res.push({
        raw: raw,
        norm: norm,
        stem: stemRu(norm),
        start: m.index,
        end: m.index + raw.length
      });
    }
    return res;
  }

  function buildSearchIndex() {
    if (searchIndexCache) return searchIndexCache;
    var items = [];

    function pushItem(route, meta, title, bodyText, priority) {
      var full = title + ' ' + bodyText;
      items.push({
        route: route,
        meta: meta,
        title: title,
        text: bodyText,
        words: textWords(full),
        priority: priority
      });
    }

    ALL_TICKETS.forEach(function (t) {
      var code = 'Билет ' + pad2(t.id);
      pushItem('ticket-' + t.id, code + ' · ' + t.section, stripHtml(t.title), stripHtml(t.officialQuestion + ' ' + t.goal), 3);

      t.blocks.forEach(function (b) {
        pushItem('ticket-' + t.id, code + ' · Теория', stripHtml(b.title), stripHtml(b.body), 1);
      });

      if (t.pitfalls && t.pitfalls.length) {
        pushItem('ticket-' + t.id, code + ' · Типичные ошибки', 'Типичные ошибки и тонкие случаи', t.pitfalls.map(stripHtml).join(' · '), 1);
      }

      t.problems.forEach(function (pr) {
        var body = stripHtml(pr.statement + ' ' + pr.solution + ' Ответ: ' + pr.answer + ' ' + pr.check);
        pushItem('ticket-' + t.id, code + ' · Задача (' + pr.level + ')', stripHtml(pr.title), body, 1);
      });
    });

    REF.dopusk.forEach(function (d) {
      pushItem('dopusk', 'Допуск · Вопрос ' + pad2(d.n), stripHtml(d.q), stripHtml(d.a), 2);
    });

    REF.formulas.forEach(function (f) {
      pushItem('memo', 'Памятка · Формула', stripHtml(f.topic), stripHtml(f.formula + ' — ' + f.cond), 2);
    });

    if (REF.checklist && REF.checklist.length) {
      pushItem('memo', 'Памятка · Чек-лист', 'Чек-лист перед экзаменом', REF.checklist.map(stripHtml).join(' · '), 1);
    }

    if (REF.algorithm && REF.algorithm.length) {
      pushItem('memo', 'Памятка · Алгоритм', 'Как разбирать сложную задачу', REF.algorithm.map(stripHtml).join(' '), 1);
    }

    searchIndexCache = items;
    return items;
  }

  function highlightMatches(str, qTokens) {
    if (!str || !qTokens.length) return escapeHtml(str);
    var out = '';
    var last = 0;
    WORD_RE.lastIndex = 0;
    var m;
    while ((m = WORD_RE.exec(str)) !== null) {
      var raw = m[0];
      var norm = normRu(raw);
      var stem = stemRu(norm);
      var hit = qTokens.some(function (tok) { return wordMatchesToken(norm, stem, tok); });
      if (hit) {
        out += escapeHtml(str.slice(last, m.index)) + '<mark>' + escapeHtml(raw) + '</mark>';
        last = m.index + raw.length;
      }
    }
    out += escapeHtml(str.slice(last));
    return out;
  }

  function buildSnippet(text, qTokens) {
    if (!text) return '';
    var words = textWords(text);
    var firstIdx = -1;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (qTokens.some(function (tok) { return wordMatchesToken(w.norm, w.stem, tok); })) {
        firstIdx = w.start;
        break;
      }
    }
    if (firstIdx === -1) {
      var shortText = text.slice(0, 190) + (text.length > 190 ? '…' : '');
      return highlightMatches(shortText, qTokens);
    }
    var from = Math.max(0, firstIdx - 60);
    var to = Math.min(text.length, firstIdx + 140);
    if (from > 0) {
      var sp = text.indexOf(' ', from);
      if (sp !== -1 && sp < firstIdx) from = sp + 1;
    }
    if (to < text.length) {
      var spEnd = text.lastIndexOf(' ', to);
      if (spEnd > firstIdx) to = spEnd;
    }
    var slice = (from > 0 ? '…' : '') + text.slice(from, to) + (to < text.length ? '…' : '');
    return highlightMatches(slice, qTokens);
  }

  function renderSearch(query) {
    var qTokens = tokenizeQuery(query);
    if (!qTokens.length) {
      renderCurrent();
      return;
    }

    var index = buildSearchIndex();
    var hits = [];

    for (var i = 0; i < index.length; i++) {
      var item = index[i];
      var allFound = qTokens.every(function (tok) {
        return item.words.some(function (w) { return wordMatchesToken(w.norm, w.stem, tok); });
      });
      if (allFound) {
        var titleWords = textWords(item.title);
        var inTitle = qTokens.some(function (tok) {
          return titleWords.some(function (w) { return wordMatchesToken(w.norm, w.stem, tok); });
        });
        hits.push({
          item: item,
          score: item.priority + (inTitle ? 4 : 0)
        });
      }
    }

    hits.sort(function (a, b) { return b.score - a.score; });

    var limited = hits.slice(0, 200);
    var html = '<div class="view-enter">' +
      '<div class="search-results-head">' +
      '<h1 class="ticket-title">Результаты поиска</h1>' +
      '<span class="section-tag">Найдено: ' + hits.length + '</span>' +
      '</div>';

    if (!limited.length) {
      html += '<div class="card"><div class="card-body"><p>По запросу «' + escapeHtml(query) + '» ничего не найдено. Попробуйте другое слово, например: <em>кривизна</em>, <em>Кавендиш</em>, <em>ускорение</em>, <em>Штрибек</em> или <em>Галилей</em>.</p></div></div>';
    } else {
      html += limited.map(function (entry) {
        var h = entry.item;
        return '<button type="button" class="search-hit" data-route="' + h.route + '">' +
          '<div class="search-hit-meta">' + escapeHtml(h.meta) + '</div>' +
          '<div class="search-hit-title">' + highlightMatches(h.title, qTokens) + '</div>' +
          '<div class="search-hit-snippet">' + buildSnippet(h.text, qTokens) + '</div>' +
          '</button>';
      }).join('');
    }
    html += '</div>';
    contentArea.innerHTML = html;

    contentArea.querySelectorAll('.search-hit').forEach(function (btn) {
      btn.addEventListener('click', function () {
        clearSearch();
        navigateTo(btn.getAttribute('data-route'));
      });
    });
  }

  function clearSearch() {
    state.searchQuery = '';
    searchInput.value = '';
    searchClear.classList.remove('visible');
    searchKbd.style.display = 'inline-block';
  }

  /* ========================================================================
     Роутинг и мобильное меню
     ======================================================================== */
  function parseRouteFromHash() {
    var h = (window.location.hash || '').replace(/^#/, '');
    if (/^ticket-([1-9]|1[0-4])$/.test(h)) return h;
    if (h === 'dopusk' || h === 'memo') return h;
    return 'ticket-1';
  }

  function navigateTo(route) {
    state.route = route;
    if (window.location.hash !== '#' + route) {
      window.location.hash = '#' + route;
    }
    renderCurrent();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderCurrent() {
    renderSidebar();
    if (state.searchQuery.trim()) {
      renderSearch(state.searchQuery);
      return;
    }
    if (state.route === 'dopusk') {
      renderDopusk();
    } else if (state.route === 'memo') {
      renderMemo();
    } else {
      var id = parseInt(state.route.replace('ticket-', ''), 10) || 1;
      renderTicket(id);
    }
  }

  function openMobileMenu() {
    sidebar.classList.add('open');
    backdrop.classList.add('open');
  }

  function closeMobileMenu() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  }

  function initEvents() {
    window.addEventListener('hashchange', function () {
      state.route = parseRouteFromHash();
      if (!state.searchQuery) renderCurrent();
    });

    searchInput.addEventListener('input', function () {
      state.searchQuery = searchInput.value;
      var hasVal = state.searchQuery.trim().length > 0;
      searchClear.classList.toggle('visible', hasVal);
      searchKbd.style.display = hasVal ? 'none' : 'inline-block';
      renderCurrent();
    });

    searchClear.addEventListener('click', function () {
      clearSearch();
      renderCurrent();
      searchInput.focus();
    });

    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      var inInput = tag === 'input' || tag === 'textarea';
      if (e.key === '/' && !inInput) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape' && state.searchQuery) {
        clearSearch();
        renderCurrent();
      } else if (!inInput && !state.searchQuery && /^ticket-/.test(state.route)) {
        var cur = parseInt(state.route.replace('ticket-', ''), 10);
        if (e.key === 'ArrowLeft' && cur > 1) navigateTo('ticket-' + (cur - 1));
        if (e.key === 'ArrowRight' && cur < 14) navigateTo('ticket-' + (cur + 1));
      }
    });

    document.getElementById('menu-btn').addEventListener('click', openMobileMenu);
    backdrop.addEventListener('click', closeMobileMenu);
    document.getElementById('print-btn').addEventListener('click', function () { window.print(); });
  }

  /* ========================================================================
     Запуск
     ======================================================================== */
  initTheme();
  initEvents();
  state.route = parseRouteFromHash();
  renderCurrent();
})();
