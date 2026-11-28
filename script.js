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
    items.forEach(function (el) { io.observe(el); });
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

  document.getElementById('year').textContent = new Date().getFullYear();
})();
