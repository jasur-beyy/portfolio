(function () {
  'use strict';

  var T = {
    uz: {
      title: 'Jasur — Frontend dasturchi',
      nav_about: 'Men haqimda', nav_skills: 'Ko‘nikmalar', nav_services: 'Xizmatlar', nav_edu: 'Ta’lim', nav_life: 'Hayot', nav_contact: 'Aloqa',
      hero_eyebrow: 'Frontend dasturchi · Kiberxavfsizlik talabasi',
      hero_h1_a: 'Men',
      hero_lead: 'Saytlar, Telegram botlar va o‘yinlar yarataman. Chiroyli ko‘rinadigan va xavfsiz ishlaydigan narsalarni yig‘ishni yaxshi ko‘raman.',
      hero_cta1: 'Bog‘lanish', hero_cta2: 'Nima qila olaman',
      fact1: 'Asosiy stek', fact2: 'Backend va tizim', fact3: 'Dizayn',
      about_h: 'Kod yozaman, tizimni tuzataman, himoya qilishni o‘rganaman.',
      about_p1: 'Men Jasurman, frontend dasturchiman. Hozir Toshkent kimyo xalqaro universitetida Axborot tizimlari va texnologiyalari yo‘nalishida, kiberxavfsizlik bo‘yicha o‘qiyapman.',
      about_p2: 'Bo‘sh vaqtimda kompyuterlar bilan shug‘ullanaman: nosozliklarni topib tuzataman, tizimni qaytadan o‘rnataman va sozlayman. Shuningdek, jamoa bilan CS2 bo‘yicha kiberspotda o‘ynayman.',
      about_p3: 'Asosiy ishim — portfolio saytlar, kiyim do‘konlari uchun saytlar, Telegram botlar va o‘yinlar yaratish.',
      skills_h: 'Ishlatadigan texnologiyalarim',
      sk1: 'Semantik markup, moslashuvchan va toza dizayn.',
      sk2: 'Interaktiv sahifalar va ilovalar.',
      sk3: 'Server, API va Telegram botlar.',
      sk4: 'Dasturlash asoslari va tizim darajasidagi fikrlash.',
      sk5: 'Interfeys dizayni va prototiplar.',
      sk6t: 'Kiberxavfsizlik', sk6: 'Axborot xavfsizligi asoslarini o‘rganyapman.',
      chip1: 'Kompyuter ta’miri', chip2: 'Tizim o‘rnatish va sozlash', chip3: 'Nosozliklarni topish',
      serv_h: 'Nima yarata olaman',
      s1t: 'Portfolio saytlar', s1p: 'O‘zingizni yoki ishingizni ko‘rsatadigan shaxsiy sayt.',
      s2t: 'Kiyim do‘koni saytlari', s2p: 'Katalog, savat va buyurtma bilan zamonaviy onlayn do‘kon.',
      s3t: 'Telegram botlar', s3p: 'Buyurtma, xabarnoma va avtomatlashtirish uchun botlar.',
      s4t: 'O‘yinlar', s4p: 'Brauzer va boshqa platformalar uchun o‘yinlar.',
      s5t: 'Kompyuter yordami', s5p: 'Nosozlikni topish, tizimni qayta o‘rnatish va sozlash.',
      edu_h: 'Hozir o‘qiyapman', edu_tag: 'Talaba',
      edu_uni: 'Toshkent kimyo xalqaro universiteti',
      edu_dir: 'Axborot tizimlari va texnologiyalari',
      edu_sub: 'Kiberxavfsizlik yo‘nalishi',
      life_h: 'Koddan tashqarida',
      l1t: 'Fitnes', l1p: 'Zalga muntazam chiqaman. Intizom kodga ham o‘tadi.',
      l2t: 'Kiberspot', l2p: 'CS2 bo‘yicha jamoa bilan o‘ynayman.',
      l3t: 'Kompyuter', l3p: 'Muammolarni tuzataman, tizimlarni sozlayman.',
      contact_h: 'Birga biror narsa yaratamizmi?',
      phone: 'Telefon', up: 'Yuqoriga ↑'
    },
    ru: {
      title: 'Jasur — Frontend-разработчик',
      nav_about: 'Обо мне', nav_skills: 'Навыки', nav_services: 'Услуги', nav_edu: 'Образование', nav_life: 'Жизнь', nav_contact: 'Контакты',
      hero_eyebrow: 'Frontend-разработчик · Студент кибербезопасности',
      hero_h1_a: 'Я',
      hero_lead: 'Создаю сайты, Telegram-ботов и игры. Люблю делать вещи, которые красиво выглядят и безопасно работают.',
      hero_cta1: 'Связаться', hero_cta2: 'Что я умею',
      fact1: 'Основной стек', fact2: 'Бэкенд и системы', fact3: 'Дизайн',
      about_h: 'Пишу код, чиню системы, учусь их защищать.',
      about_p1: 'Я Жасур, frontend-разработчик. Сейчас учусь в Ташкентском международном химическом университете по направлению «Информационные системы и технологии», специализация — кибербезопасность.',
      about_p2: 'В свободное время занимаюсь компьютерами: нахожу и устраняю неисправности, переустанавливаю и настраиваю системы. Также играю в киберспорте по CS2 в команде.',
      about_p3: 'Основная работа — портфолио-сайты, сайты для магазинов одежды, Telegram-боты и игры.',
      skills_h: 'Технологии, с которыми работаю',
      sk1: 'Семантическая вёрстка, адаптивный и чистый дизайн.',
      sk2: 'Интерактивные страницы и приложения.',
      sk3: 'Сервер, API и Telegram-боты.',
      sk4: 'Основы программирования и системное мышление.',
      sk5: 'Дизайн интерфейсов и прототипы.',
      sk6t: 'Кибербезопасность', sk6: 'Изучаю основы информационной безопасности.',
      chip1: 'Ремонт компьютеров', chip2: 'Установка и настройка систем', chip3: 'Поиск неисправностей',
      serv_h: 'Что я могу создать',
      s1t: 'Портфолио-сайты', s1p: 'Личный сайт, который показывает вас и вашу работу.',
      s2t: 'Сайты для магазинов одежды', s2p: 'Современный онлайн-магазин с каталогом, корзиной и заказами.',
      s3t: 'Telegram-боты', s3p: 'Боты для заказов, уведомлений и автоматизации.',
      s4t: 'Игры', s4p: 'Игры для браузера и других платформ.',
      s5t: 'Помощь с компьютером', s5p: 'Поиск неисправностей, переустановка и настройка системы.',
      edu_h: 'Сейчас учусь', edu_tag: 'Студент',
      edu_uni: 'Ташкентский международный химический университет',
      edu_dir: 'Информационные системы и технологии',
      edu_sub: 'Направление: кибербезопасность',
      life_h: 'Вне кода',
      l1t: 'Фитнес', l1p: 'Регулярно хожу в зал. Дисциплина переносится и в код.',
      l2t: 'Киберспорт', l2p: 'Играю в CS2 в команде.',
      l3t: 'Компьютеры', l3p: 'Решаю проблемы и настраиваю системы.',
      contact_h: 'Создадим что-нибудь вместе?',
      phone: 'Телефон', up: 'Наверх ↑'
    }
  };

  var KEY = 'lang';
  var buttons = document.querySelectorAll('[data-lang]');

  function pick() {
    try { var s = localStorage.getItem(KEY); if (s === 'uz' || s === 'ru') return s; } catch (e) {}
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'uz'];
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase();
      if (l.indexOf('ru') === 0) return 'ru';
      if (l.indexOf('uz') === 0) return 'uz';
    }
    return 'uz';
  }

  function apply(lang) {
    var d = T[lang];
    document.documentElement.lang = lang;
    document.title = d.title;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] != null) el.textContent = d[k];
    });
    buttons.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lang') === lang); });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    if (window.__rot) window.__rot(lang);
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
  });
  apply(pick());

  // nav
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var burger = document.getElementById('burger');
  var links = document.getElementById('links');
  function closeMenu() { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    setTimeout(function () { items.forEach(function (el) { io.observe(el); }); }, 1100);
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // soft moon glow follows the pointer
  var moon = document.querySelector('.moon');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (moon && !reduce && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 30;
      var y = (e.clientY / window.innerHeight - 0.5) * 30;
      moon.style.transform = 'translate(' + x + 'px,calc(-50% + ' + y + 'px))';
    }, { passive: true });
  }

  // ================= extra animations =================
  var fine = !!(window.matchMedia && window.matchMedia('(pointer:fine)').matches);

  // scroll progress + gallery parallax
  var bar = document.getElementById('progress');
  var shots = document.querySelectorAll('.shot');
  var ticking = false;
  function frame() {
    ticking = false;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
    if (!reduce) {
      shots.forEach(function (s) {
        var r = s.getBoundingClientRect(), vh = window.innerHeight;
        var p = ((r.top + r.height / 2) - vh / 2) / vh;
        s.style.setProperty('--p', Math.max(-1, Math.min(1, p)).toFixed(3));
      });
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }, { passive: true });
  window.addEventListener('resize', frame);
  frame();

  // active nav link
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('#links a'));
  var secs = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var i = secs.indexOf(e.target);
          navLinks.forEach(function (a, k) { a.classList.toggle('active', k === i); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { if (s) so.observe(s); });
  }

  // typing role
  var WORDS = {
    uz: ['Frontend dasturchi', 'Telegram botlar yaratuvchi', 'Kiberxavfsizlik talabasi', 'CS2 o‘yinchisi'],
    ru: ['Frontend-разработчик', 'Создатель Telegram-ботов', 'Студент кибербезопасности', 'Игрок CS2']
  };
  var rot = document.getElementById('rot');
  var rt = 0;
  function runRot(lang) {
    clearTimeout(rt);
    if (!rot) return;
    var words = WORDS[lang] || WORDS.uz, wi = 0, ci = 0, del = false;
    if (reduce) { rot.textContent = words[0]; return; }
    rot.textContent = '';
    (function tick() {
      var w = words[wi];
      if (!del) {
        ci++; rot.textContent = w.slice(0, ci);
        if (ci === w.length) { del = true; rt = setTimeout(tick, 1700); return; }
        rt = setTimeout(tick, 70);
      } else {
        ci--; rot.textContent = w.slice(0, ci);
        if (ci === 0) { del = false; wi = (wi + 1) % words.length; rt = setTimeout(tick, 350); return; }
        rt = setTimeout(tick, 35);
      }
    })();
  }
  window.__rot = runRot;
  if (rot) rot.textContent = '';
  setTimeout(function () { runRot(document.documentElement.lang === 'ru' ? 'ru' : 'uz'); }, 1000);

  // seamless marquee
  document.querySelectorAll('.marquee .track').forEach(function (t) { t.innerHTML += t.innerHTML; });

  // cursor glow
  var glow = document.getElementById('glow');
  if (glow && fine && !reduce) {
    var gx = window.innerWidth / 2, gy = window.innerHeight / 2, tx = gx, ty = gy;
    window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; glow.style.opacity = 1; }, { passive: true });
    (function loop() {
      gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
      glow.style.transform = 'translate(' + (gx - 200) + 'px,' + (gy - 200) + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  // spotlight on cards
  document.querySelectorAll('.skill,.c,.edu').forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // magnetic buttons
  if (fine && !reduce) {
    document.querySelectorAll('.btn,.logo').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - (r.left + r.width / 2)) * 0.25;
        var y = (e.clientY - (r.top + r.height / 2)) * 0.35;
        el.style.translate = x + 'px ' + y + 'px';
      });
      el.addEventListener('mouseleave', function () { el.style.translate = ''; });
    });
  }

  // hero photo inner parallax
  var hp = document.querySelector('.hero-photo');
  var himg = hp && hp.querySelector('img');
  if (hp && himg && fine && !reduce) {
    hp.addEventListener('mousemove', function (e) {
      var r = hp.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      himg.style.transform = 'scale(1.1) translate(' + (-x * 22) + 'px,' + (-y * 22) + 'px)';
    });
    hp.addEventListener('mouseleave', function () { himg.style.transform = ''; });
  }

  // twinkling stars
  var cv = document.getElementById('stars');
  if (cv && !reduce && cv.getContext) {
    var ctx = cv.getContext('2d'), stars = [], SW = 0, SH = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), run = true;
    var size = function () {
      SW = cv.width = Math.round(window.innerWidth * dpr);
      SH = cv.height = Math.round(window.innerHeight * dpr);
      cv.style.width = window.innerWidth + 'px'; cv.style.height = window.innerHeight + 'px';
      var n = Math.round(window.innerWidth * window.innerHeight / 14000);
      stars = [];
      for (var i = 0; i < n; i++) {
        stars.push({ x: Math.random() * SW, y: Math.random() * SH, r: (Math.random() * 1.2 + 0.3) * dpr,
          s: Math.random() * 0.002 + 0.0008, p: Math.random() * 6.28, v: (Math.random() * 0.08 + 0.02) * dpr });
      }
    };
    var draw = function () {
      if (!run) return;
      ctx.clearRect(0, 0, SW, SH);
      var t = performance.now();
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        s.y -= s.v;
        if (s.y < -2) { s.y = SH + 2; s.x = Math.random() * SW; }
        var a = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * s.s + s.p));
        ctx.fillStyle = 'rgba(255,236,214,' + a.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    size();
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) draw(); });
    draw();
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
