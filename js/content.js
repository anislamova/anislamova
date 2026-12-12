/* ============================================================
   КОНТЕНТ САЙТУ. Усе, що можна змінювати, лежить тут.
   - cfg: контакти й налаштування (email поставте свій)
   - projects: порядок = порядок карток. Щоб додати проєкт, скопіюйте один запис
     (і додайте його тексти в ua.projects та en.projects на ту саму позицію).
   - ua / en: усі тексти. Структура в обох мовах однакова.
   ============================================================ */
window.SITE = {
  /* слова з мемом при наведенні: слово → картинка (100×100 у показі, файл 200×200). Діє в текстах кроків кейсів */
  tips: { research: { img: 'img/meme-research.webp' } },
  cfg: {
    email: 'annaislamova@gmail.com',
    telegram: 'an_chois',
    instagram: 'an.chois',
    formEndpoint: 'https://formspree.io/f/meakeobe'            /* сюди пізніше: посилання Formspree / Web3Forms. Поки порожньо = тестовий режим */
  },

  projects: [
    { slug: 'yakaboo',      img: 'cases/festival.webp', color: 'pink',    pos: '50% 40%' },
    { slug: 'capulus',      img: 'img/p2.webp', color: 'green',   pos: '50% 50%' },
    { slug: 'festival',     img: 'img/p3.webp', color: 'cream',   pos: '50% 50%' },
    { slug: 'zminotvortsi', img: 'img/p4.webp', color: 'pink', pos: '50% 50%' },
    { slug: 'shans',        img: 'img/sh1.webp', imgs: ['img/sh1.webp', 'img/sh2.webp', 'img/sh3.webp', 'img/sh4.webp'], color: 'green', pos: '50% 50%' }
  ],

  /* «Інше»: проєкти поза топ-5. Порожньо = 4 порожні комірки. Додайте { img:'img/x.webp', title:'...' } у цей масив */
  others: [
    { slug: 'sites', img: 'cases/petcare-laptop.webp', video: 'cases/petcare-laptop.mp4', title: 'Лендінги та сайти' },
    { href: 'https://www.behance.net/3b37e7fc', img: 'cases/retouch.webp', title: 'Фото, ретуш, колажування' },
    { href: 'https://readymag.website/4635031', img: 'img/yakaboo-readymag.webp', title: 'Yakaboo: банери і SMM' }
  ],

  ua: {
    meta: {
      title: 'Анна Ісламова — графічна дизайнерка | Портфоліо, Київ',
      brand: 'Designer Islamova',
      description: 'Портфоліо Анни Ісламової, графічної дизайнерки з Києва: обкладинки книжок, айдентика, мерч, верстка й лендінги. Design Team Lead, 5+ років досвіду.'
    },
    nav: { works: 'Роботи', about: 'Про мене', contact: 'Контакти', menu: 'Меню', theme: 'Змінити тему', lang: 'Мова' },
    loader: { loading: 'LOADING' },
    hero: { l1: 'Designer', l2: 'Islamova' },
    skills: {
      title: '*Мої* навички',
      items: ['Графічний дизайн та айдентика', 'Книжкові обкладинки та верстка', 'Додрукарська підготовка (Prepress)', 'Лендінги та дизайн сайтів (Middle)', 'Дизайн-системи та гайдлайни', 'Digital-реклама та соцмережі', 'Інфографіка та візуалізація даних', 'Ретуш та артдирекшн зйомок', 'Анімація та відеомонтаж', 'Design Review та дизайн-процеси'],
      cta: 'Більше про мій досвід'
    },
    about: {
      title: 'Дизайн починається не у *Figma*, а з правильних запитань.',
      lead: 'Спочатку не «як це має виглядати?», а «що це має вирішити?»',
      text: 'Я дизайнерка, яка дивиться на візуал не тільки як на «гарну картинку», а як на інструмент, що працює на аудиторію і бізнес. Мій шлях через SMM, створення контенту, продюсування YouTube-каналу автоблогера, керування командою дизайнерів і кав’ярнею Capulus навчив мене бачити за кожним дизайн-рішенням людину, яка його сприйме, і наслідки для бренду та продажів. Я веду проєкт повним циклом: від першої гіпотези й композиції до продакшену, поліграфії та дизайн-рев’ю.',
      facts: ['5+ років досвіду']
    },
    exp: {
      title: 'Досвід',
      items: [
        { when: '2026 — дотепер', what: 'Графічна дизайнерка, Defense', whatM: 'Графічна дизайнерка, Defense', note: 'NDA' },
        { when: '2025 — 2026', what: 'Генеральна директорка та дизайнерка, Capulus', note: 'Керування кав’ярнею, редизайн, дизайн-система, програма лояльності. Заклад зруйновано внаслідок російського обстрілу 20.11.2026.' },
        { when: '2025 — дотепер', what: 'Дизайнерка книжкових обкладинок, Yakaboo Publishing', note: 'Проєктно. Концепції, шрифт, макети до друку.' },
        { when: '2025 — дотепер', what: 'Графічна дизайнерка, «Змінотворці»', note: 'Проєктно. Айдентика, мерч, картки, фотовол, закладинка, стікери.' },
        { when: '2025', what: 'Creative Producer, Автомобільний блог', note: 'NDA' },
        { when: '2024 — 2025', what: 'Graphic Design Team Lead, Yakaboo', note: 'Команда з двох дизайнерів (графічна й UX/UI), рекламні кампанії, дизайн-рев’ю. Раніше Content Creator.' },
        { when: '2023 — 2024', what: 'Графічна дизайнерка, «Шанс на зміни»', note: 'Верстка й ілюстрації зошита психологічної освіти, листівки, футболки, стікери.' },
        { when: '2023 — 2024', what: 'SMM-менеджерка та графічна дизайнерка, Wallstyle', note: '' },
        { when: '2021 — 2024', what: 'Фотографка, ретушерка, графічна дизайнерка', note: 'Фріланс' },
        { when: '2021 — 2022', what: 'Викладачка графічного дизайну, Logika School', note: '' }
      ]
    },
    other: { title: 'Інше' },
    works: {
      title: 'Топ-5 проєктів', back: 'Усі проєкти', open: 'Відкрити кейс', soon: 'Сторінки кейсів з’являться на наступному етапі.',
      prev: 'Попередній проєкт', next: 'Наступний проєкт'
    },
    projects: [
      { title: 'Yakaboo Publishing', text: '14 книжкових обкладинок для різних жанрів: від технотрилерів до популярної астрології.', tag: 'Обкладинки · 2025 — дотепер' },
      { title: 'Capulus', text: 'Редизайн кав’ярні та нова дизайн-система: меню, плакати, тех-карта для бариста й програма лояльності, оформлена як гра.', tag: 'Брендинг · 2025 — 2026' },
      { title: 'Yakaboo', text: 'Від контент-мейкерки до Graphic Design Team Lead: дизайн, зйомка, монтаж, анімації, мерч і стенд на фестивалі «Книжкова країна».', tag: 'Дизайн і контент' },
      { title: 'Змінотворці', text: 'Візуальні концепції для освітньої організації підлітків: від зимового табору до колекційних карток для донорів.', tag: 'Айдентика · Мерч · Картки' },
      { title: 'Шанс на зміни', text: 'Зошит із трьох частин для психологічної освіти підлітків: верстка з нуля й ілюстрації до кожної частини.', tag: 'Верстка · Ілюстрація · 2023 — 2024' }
    ],
    contact: {
      title: 'Давайте *працювати* разом.',
      lead: 'Якщо вам сподобалось портфоліо, буду рада поспівпрацювати. Напишіть мені, і ми обговоримо вашу задачу.',
      email: 'Пошта', telegram: 'Telegram', instagram: 'Instagram', city: 'Місто', cityVal: 'Київ',
      form: {
        title: 'Розкажіть про проєкт',
        note: 'Опишіть свою задачу, мету та бажані терміни. Я ознайомлюся із запитом і відповім протягом кількох днів.',
        name: 'Ім’я', contact: 'Email або інший контакт', task: 'Опис завдання', goal: 'Мета проєкту', term: 'Бажані терміни',
        consent: 'Надсилаючи заявку, ви погоджуєтесь на обробку введених даних відповідно до', privacy: 'політики конфіденційності',
        send: 'Надіслати заявку',
        required: 'Заповніть, будь ласка, ім’я, контакт і опис завдання.',
        test: 'Тестовий режим: форму ще не підключено, заявку не надіслано.',
        ok: 'Дякую! Заявку надіслано.', fail: 'Не вдалося надіслати. Спробуйте ще раз або напишіть на пошту.'
      },
      copied: 'Скопійовано'
    },
    foot: { l: 'Анна Ісламова · Графічна дизайнерка', privacy: 'Політика конфіденційності', r: String(new Date().getFullYear()) }
  },

  en: {
    meta: {
      title: 'Anna Islamova — Graphic Designer & Design Team Lead, Kyiv',
      brand: 'Designer Islamova',
      description: 'Portfolio of Anna Islamova, a graphic designer from Kyiv: book covers, identity, merch, layout and landing pages. Design Team Lead, 5+ years of experience.'
    },
    nav: { works: 'Work', about: 'About', contact: 'Contact', menu: 'Menu', theme: 'Switch theme', lang: 'Language' },
    loader: { loading: 'LOADING' },
    hero: { l1: 'Designer', l2: 'Islamova' },
    skills: {
      title: '*My* skills',
      items: ['Graphic design & identity', 'Book covers & layout', 'Prepress', 'Landing pages & web design (Middle)', 'Design systems & guidelines', 'Digital ads & social media', 'Infographics & data visualisation', 'Retouching & photo art direction', 'Animation & video editing', 'Design review & design processes'],
      cta: 'More about my experience'
    },
    about: {
      title: 'Design starts not in *Figma*, but with the right questions.',
      lead: 'Not “how should it look?” first, but “what should it solve?”',
      text: 'I am a graphic designer and Design Team Lead. I work with brands, publishers and visual systems: from the first hypothesis and composition to production, print and design review. I led a team of designers and ran my own coffee shop, Capulus, and worked with Yakaboo: I designed 14 covers for the publisher, and in one month we built a booth for the “Book Country” festival.',
      facts: ['5+ years of experience']
    },
    exp: {
      title: 'Experience',
      items: [
        { when: '2026 — present', what: 'Graphic designer, Defence', whatM: 'Graphic designer, Defense', note: 'NDA' },
        { when: '2025 — 2026', what: 'CEO and designer, Capulus', note: 'Running the coffee shop, redesign, design system, loyalty programme. The venue was destroyed by a Russian shelling on 20.11.2026.' },
        { when: '2025 — present', what: 'Book cover designer, Yakaboo Publishing', note: 'Project-based. Concepts, typography, print-ready layouts.' },
        { when: '2025 — present', what: 'Graphic designer, “Zminotvortsi”', note: 'Project-based. Identity, merch, cards, photo wall, bookmark, stickers.' },
        { when: '2025', what: 'Creative Producer, automotive blog', note: 'NDA' },
        { when: '2024 — 2025', what: 'Graphic Design Team Lead, Yakaboo', note: 'A team of two designers (graphic and UX/UI), ad campaigns, design review. Previously Content Creator.' },
        { when: '2023 — 2024', what: 'Graphic designer, “Shans na zminy”', note: 'Layout and illustrations for a psychological education workbook, postcards, T-shirts, stickers.' },
        { when: '2023 — 2024', what: 'SMM manager and graphic designer, Wallstyle', note: '' },
        { when: '2021 — 2024', what: 'Photographer, retoucher, graphic designer', note: 'Freelance' },
        { when: '2021 — 2022', what: 'Graphic design teacher, Logika School', note: '' }
      ]
    },
    other: { title: 'Other' },
    works: {
      title: 'Top 5 projects', back: 'All projects', open: 'Open case study', soon: 'Case study pages will appear in the next stage.',
      prev: 'Previous project', next: 'Next project'
    },
    projects: [
      { title: 'Yakaboo Publishing', text: '14 book covers across genres, from tech thrillers to popular astrology.', tag: 'Covers · 2025 — present' },
      { title: 'Capulus', text: 'A coffee shop redesign and a new design system: menu, posters, a barista tech card and a loyalty programme designed as a game.', tag: 'Branding · 2025 — 2026' },
      { title: 'Yakaboo', text: 'From content maker to Graphic Design Team Lead: design, shooting, editing, animation, merch and a booth for the “Book Country” festival.', tag: 'Design & content' },
      { title: 'Zminotvortsi', text: 'Visual concepts for an educational organisation for teenagers: from a winter camp to collectible donor cards.', tag: 'Identity · Merch · Cards' },
      { title: 'Shans na zminy', text: 'A three-part psychological education workbook for teenagers: layout from scratch and illustrations for every part.', tag: 'Layout · Illustration · 2023 — 2024' }
    ],
    contact: {
      title: 'Let’s *work* together.',
      lead: 'If you liked the portfolio, I would be happy to work together. Write to me and we will discuss your task.',
      email: 'Email', telegram: 'Telegram', instagram: 'Instagram', city: 'City', cityVal: 'Kyiv',
      form: {
        title: 'Tell me about your project',
        note: 'Describe your task, goal and preferred deadline. I will review your request and reply within a few days.',
        name: 'Name', contact: 'Email or other contact', task: 'Task description', goal: 'Project goal', term: 'Preferred deadline',
        consent: 'By sending the request, you agree to the processing of the data you enter in accordance with the', privacy: 'privacy policy',
        send: 'Send request',
        required: 'Please fill in your name, contact and task description.',
        test: 'Test mode: the form is not connected yet, nothing was sent.',
        ok: 'Thank you! Your request has been sent.', fail: 'Could not send. Please try again or email me.'
      },
      copied: 'Copied'
    },
    foot: { l: 'Anna Islamova · Graphic designer', privacy: 'Privacy policy', r: String(new Date().getFullYear()) }
  }
};
