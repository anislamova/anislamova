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
    { slug: 'shans',        img: 'img/sh1.webp', imgs: ['img/sh1.webp', 'img/sh2.webp', 'img/sh3.webp', 'img/sh4.webp'], color: 'green', pos: '50% 50%' },
    { slug: 'sites',        img: 'cases/petcare-laptop.webp', video: 'cases/petcare-laptop.mp4', color: 'cream', pos: '50% 50%' },
    { slug: 'aishoot',      img: 'cases/ai-cover.webp', color: 'pink', pos: '50% 30%' },
    { href: 'https://www.behance.net/3b37e7fc', img: 'cases/retouch.webp', color: 'green', pos: '50% 0%' }
  ],

  ua: {
    meta: {
      title: 'Анна Ісламова — графічна дизайнерка | Портфоліо, працюю віддалено',
      brand: 'Designer Islamova',
      description: 'Портфоліо Анни Ісламової, графічної дизайнерки: обкладинки книжок, айдентика, мерч, верстка й лендінги. Design Team Lead, 5+ років досвіду.'
    },
    nav: { works: 'Проєкти', about: 'Про мене', contact: 'Контакти', menu: 'Меню', theme: 'Змінити тему', lang: 'Мова' },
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
        { when: '2026 — парттайм', what: 'Графічна дизайнерка, Defense', whatM: 'Графічна дизайнерка, Defense', note: 'NDA' },
        { when: '2025 — 2026', what: 'Генеральна директорка та дизайнерка, Capulus', note: 'Керування кав’ярнею, редизайн, дизайн-система, програма лояльності. Заклад зруйновано внаслідок російського обстрілу 20.11.2026.' },
        { when: '2025 — проєктно', what: 'Дизайнерка книжкових обкладинок, Yakaboo Publishing', note: '14 обкладинок у різних жанрах. Концепції, шрифт, макети до друку.' },
        { when: '2025 — проєктно', what: 'Графічна дизайнерка, «Змінотворці»', note: 'Айдентика, мерч, картки, фотовол, закладинка, стікери.' },
        { when: '2025', what: 'Creative Producer, Автомобільний блог', note: 'NDA. Керування знімальною групою, планування й контроль зйомок, контент-план на місяць, залучення блогерів і просування, обкладинки до відео, вигрузка на YouTube, контроль авторських прав і правил спільноти.' },
        { when: '2024 — 2025', what: 'Graphic Design Team Lead, Yakaboo', note: 'Команда з двох дизайнерів (графічна й UX/UI), дизайн-рев’ю, рекламні кампанії. За місяць разом з командою створила стенд для фестивалю «Книжкова країна» та мерч.' },
        { when: '2024', what: 'Content Creator, Yakaboo', note: 'Контент для Instagram: дизайн, зйомка, монтаж, анімація. Через півроку підвищена до Team Lead.' },
        { when: '2023 — 2024', what: 'Графічна дизайнерка, «Шанс на зміни»', note: 'Верстка й ілюстрації зошита психологічної освіти, листівки, футболки, стікери.' },
        { when: '2023 — 2024', what: 'SMM-менеджерка та графічна дизайнерка, Wallstyle', note: '' },
        { when: 'проєктно', what: 'Ретушерка, Amazon Fashion', note: 'Ретуш фото для сайту.' },
        { when: '2021 — 2024', what: 'Фотографка, ретушерка, графічна дизайнерка', note: 'Фріланс. Комерційна ретуш і графічний дизайн.' },
        { when: '2021 — 2022', what: 'Викладачка графічного дизайну, Logika School', note: '' }
      ]
    },
    works: {
      title: 'Проєкти', back: 'Усі проєкти', open: 'Відкрити кейс', soon: 'Сторінки кейсів з’являться на наступному етапі.',
      prev: 'Попередній проєкт', next: 'Наступний проєкт'
    },
    projects: [
      { title: 'Yakaboo Publishing', text: '14 книжкових обкладинок для різних жанрів: від технотрилерів до популярної астрології.', tag: 'Обкладинки · 2025 — дотепер' },
      { title: 'Capulus', text: 'Редизайн кав’ярні та нова дизайн-система: меню, плакати, тех-карта для бариста й програма лояльності, оформлена як гра.', tag: 'Брендинг · 2025 — 2026' },
      { title: 'Yakaboo', text: 'Від контент-мейкерки до Graphic Design Team Lead: дизайн, зйомка, монтаж, анімації, мерч і стенд на фестивалі «Книжкова країна».', tag: 'Дизайн і контент' },
      { title: 'Змінотворці', text: 'Візуальні концепції для освітньої організації підлітків: від зимового табору до колекційних карток для донорів.', tag: 'Айдентика · Мерч · Картки' },
      { title: 'Шанс на зміни', text: 'Зошит із трьох частин для психологічної освіти підлітків: верстка з нуля й ілюстрації до кожної частини.', tag: 'Верстка · Ілюстрація · 2023 — 2024' },
      { title: 'Лендінги та сайти', text: 'Сайт для ветеринарної клініки Pet Care.', tag: 'Веб-дизайн' },
      { title: 'AI-фотосесії', text: 'Фотосесії з AI-моделлю: від товарного фото речі до кадрів в образах.', tag: 'AI · Фотосесії' },
      { title: 'Фото, ретуш, колажування', text: 'Ретуш і колажі. Більше робіт на Behance.', tag: 'Ретуш · Behance' }
    ],
    contact: {
      title: 'Давайте *працювати* разом.',
      lead: 'Якщо вам сподобалось портфоліо, буду рада поспівпрацювати. Напишіть мені, і ми обговоримо вашу задачу.',
      email: 'Пошта', telegram: 'Telegram', instagram: 'Instagram',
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
      title: 'Anna Islamova — Graphic Designer & Design Team Lead',
      brand: 'Designer Islamova',
      description: 'Portfolio of Anna Islamova, a graphic designer: book covers, identity, merch, layout and landing pages. Design Team Lead, 5+ years of experience.'
    },
    nav: { works: 'Projects', about: 'About', contact: 'Contact', menu: 'Menu', theme: 'Switch theme', lang: 'Language' },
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
        { when: '2026 — part-time', what: 'Graphic designer, Defence', whatM: 'Graphic designer, Defense', note: 'NDA' },
        { when: '2025 — 2026', what: 'CEO and designer, Capulus', note: 'Running the coffee shop, redesign, design system, loyalty programme. The venue was destroyed by a Russian shelling on 20.11.2026.' },
        { when: '2025 — project-based', what: 'Book cover designer, Yakaboo Publishing', note: '14 covers across genres. Concepts, typography, print-ready layouts.' },
        { when: '2025 — project-based', what: 'Graphic designer, “Zminotvortsi”', note: 'Identity, merch, cards, photo wall, bookmark, stickers.' },
        { when: '2025', what: 'Creative Producer, automotive blog', note: 'NDA. Managing the film crew, planning and overseeing shoots, a monthly content plan, bringing in bloggers and promotion, video covers, YouTube uploads, copyright and community-guidelines control.' },
        { when: '2024 — 2025', what: 'Graphic Design Team Lead, Yakaboo', note: 'A team of two designers (graphic and UX/UI), design review, ad campaigns. Within a month, together with the team, created a booth for the “Book Country” festival and merch.' },
        { when: '2024', what: 'Content Creator, Yakaboo', note: 'Instagram content: design, shooting, editing, animation. Promoted to Team Lead after six months.' },
        { when: '2023 — 2024', what: 'Graphic designer, “Shans na zminy”', note: 'Layout and illustrations for a psychological education workbook, postcards, T-shirts, stickers.' },
        { when: '2023 — 2024', what: 'SMM manager and graphic designer, Wallstyle', note: '' },
        { when: 'project-based', what: 'Retoucher, Amazon Fashion', note: 'Photo retouching for the website.' },
        { when: '2021 — 2024', what: 'Photographer, retoucher, graphic designer', note: 'Freelance. Commercial retouching and graphic design.' },
        { when: '2021 — 2022', what: 'Graphic design teacher, Logika School', note: '' }
      ]
    },
    works: {
      title: 'Projects', back: 'All projects', open: 'Open case study', soon: 'Case study pages will appear in the next stage.',
      prev: 'Previous project', next: 'Next project'
    },
    projects: [
      { title: 'Yakaboo Publishing', text: '14 book covers across genres, from tech thrillers to popular astrology.', tag: 'Covers · 2025 — present' },
      { title: 'Capulus', text: 'A coffee shop redesign and a new design system: menu, posters, a barista tech card and a loyalty programme designed as a game.', tag: 'Branding · 2025 — 2026' },
      { title: 'Yakaboo', text: 'From content maker to Graphic Design Team Lead: design, shooting, editing, animation, merch and a booth for the “Book Country” festival.', tag: 'Design & content' },
      { title: 'Zminotvortsi', text: 'Visual concepts for an educational organisation for teenagers: from a winter camp to collectible donor cards.', tag: 'Identity · Merch · Cards' },
      { title: 'Shans na zminy', text: 'A three-part psychological education workbook for teenagers: layout from scratch and illustrations for every part.', tag: 'Layout · Illustration · 2023 — 2024' },
      { title: 'Landing pages & websites', text: 'A website for the Pet Care veterinary clinic.', tag: 'Web design' },
      { title: 'AI photoshoots', text: 'Photoshoots with an AI model: from a product photo to looks in full scenes.', tag: 'AI · Photoshoots' },
      { title: 'Photo, retouching, collage', text: 'Retouching and collages. More work on Behance.', tag: 'Retouching · Behance' }
    ],
    contact: {
      title: 'Let’s *work* together.',
      lead: 'If you liked the portfolio, I would be happy to work together. Write to me and we will discuss your task.',
      email: 'Email', telegram: 'Telegram', instagram: 'Instagram',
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
