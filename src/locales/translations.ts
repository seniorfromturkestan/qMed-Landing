export type Language = 'RU' | 'KZ' | 'EN'

export interface TranslationSchema {
  header: {
    subtitle: string
    nav: {
      platform: string
      features: string
      scenarios: string
      faq: string
    }
    /** Кнопка формы заявки: шапка, меню, первый экран, синий блок, «Платформа для врача» */
    discuss: string
    /** Вход в кабинет врача: короткая подпись в шапке и полная в меню и блоке врача */
    login: string
    loginLong: string
  }
  hero: {
    words: string[]
    subtitle: string
    description: string
    downloadApp: string
    patientsCount: string
    grants: {
      presidential: string
      healthMinistry: string
      cardioAssoc: string
      rphc: string
      asfendiyarov: string
    }
  }
  marquee: string
  mission: {
    solutionTitle: string
    solutionText: string
    goalTitle: string
    goalText: string
  }
  promo: {
    title: string
    watchButton: string
  }
  stats: {
    title: string
    description: string
    item1: string
    item2: string
    item3: string
    item4: string
  }
  founder: {
    name: string
    title: string
    quote: string
  }
  products: {
    doctorTitle: string
    doctorSpan: string
    doctorText: string
    watch: string
    pause: string
    patientTitle: string
    patientSpan: string
    patientText: string
  }
  faq: {
    title: string
    items: Array<{ id: number; title: string; content: string }>
  }
  news: {
    title: string
    subtitle: string
    items: Array<{ id: number; title: string }>
  }
  meta: {
    landingTitle: string
    landingDescription: string
    landingOg: string
    logoAlt: string
    newsTitle: string
    newsDescription: string
  }
  a11y: { menu: string; close: string; download: string }
  blog: {
    title: string
    titleEnd: string
    subtitle: string
    crumb: string
    home: string
    all: string
    readMore: string
    share: string
    copy: string
    copied: string
    other: string
    otherSpan: string
    empty: string
    showMore: string
    loadError: string
    articleError: string
    retry: string
  }
  notFound: { title: string; text: string; home: string }
  recommendations: {
    title: string
    titleSpan: string
    subtitle: string
    letter: string
    read: string
    translated: string
    version: string
    zoomIn: string
    zoomOut: string
    prev: string
    next: string
    heroLink: string
    pagesShort: string
  }
  team: {
    title: string
    titleSpan: string
    titleEnd: string
    subtitle: string
    crumb: string
    prev: string
    next: string
  }
  trust: {
    title: string
    titleSpan: string
    subtitle: string
    number: string
    confirmed: string
    note: string
    since: string
    validUntil: string
    openDocument: string
    download: string
    openNewTab: string
    zoomIn: string
    zoomOut: string
    documents: Record<'ib' | 'registry' | 'copyright' | 'ktp' | 'aifc' | 'astanaHub', { title: string; description: string }>
  }
  contactBanner: {
    title: string
  }
  footer: {
    subtitle: string
    description: string
    sections: string
    contacts: string
    address: string
    /** {year} заменяется текущим годом */
    rights: string
    documents: string
    privacyPolicy: string
    publicOffer: string
  }
  modal: {
    title: string
    description: string
    clinicRole: string
    patientRole: string
    namePlaceholder: string
    phonePlaceholder: string
    contextPlaceholder: string
    /** Примеры внутри полей */
    nameExampleClinic: string
    nameExamplePatient: string
    contextExample: string
    consentText: string
    submitBtn: string
    submitting: string
    successTitle: string
    successSubtitle: string
    detailsTitle: string
    organizationLabel: string
    roleLabel: string
    phoneLabel: string
    contextLabel: string
    closeBtn: string
    error: string
  }
}

export const translations: Record<Language, TranslationSchema> = {
  RU: {
    header: {
      subtitle: 'Digital chronic care platform',
      nav: {
        platform: 'Платформа',
        features: 'Возможности',
        scenarios: 'Сценарии',
        faq: 'FAQ',
      },
      discuss: 'Обсудить внедрение',
      login: 'Войти',
      loginLong: 'Войти в кабинет врача',
    },
    hero: {
      words: ['AI', 'ПУЗ', 'Health', 'Мониторинг', 'Аналитика', 'ПМСП', 'Поддержка', 'Контроль'],
      subtitle: 'Цифровая платформа для пациента и медицинской организации',
      description: 'qMed AI помогает пациенту быть под наблюдением каждый день, а медицинской организации – раньше видеть риски и вовремя реагировать.',
      downloadApp: 'Скачать приложение',
      patientsCount: 'пациентов уже с нами',
      grants: {
        presidential: 'Президентский грант',
        healthMinistry: 'Министерство здравоохранения РК',
        cardioAssoc: 'Ассоциация кардиологов РК',
        rphc: 'Республиканский центр ПМСП',
        asfendiyarov: 'КазНМУ им. Асфендиярова',
      },
    },
    marquee: 'Ежедневный самоконтроль пациента • Сигналы риска и очередь внимания • ЗОЖ-кабинеты: курение, алкоголь, питание, активность • Аналитика для медицинской команды • ',
    mission: {
      solutionTitle: 'Решение',
      solutionText: 'Платформа открывает доступ пациентам по самоконтролю хронических неинфекционных заболеваний ХСН, АГ, СД и облегчает взаимодействие с медицинским персоналом.',
      goalTitle: 'Наша цель',
      goalText: 'Внедрить систему, которая позволит пациентам эффективно самоконтролировать заболевание, тем самым предотвращая его прогрессирование и снижая количество госпитализаций и смертности.',
    },
    promo: {
      title: 'Промо-видео о платформе qMed AI',
      watchButton: 'Смотреть промо-видео',
    },
    stats: {
      title: 'Эффект для программы',
      description: 'qMed AI делает хроническое наблюдение быстрее, прозрачнее и управляемее: данные → риск → очередь внимания → действие → результат.',
      item1: 'ежедневных ответов автоматически распределяются по зонам риска',
      item2: 'быстрее команда находит пациентов для приоритетного контакта',
      item3: 'меньше ручной рутины у координаторов и медперсонала',
      item4: 'мониторинг статусов пациентов и динамики программы',
    },
    founder: {
      name: 'Нұрлан Биімбет',
      title: 'Founder & CEO, qMed AI',
      quote: '«Мы создаем цифровую телемедицинскую экосистему, которая помогает клиникам оптимизировать процессы, врачам – раскрыть свой потенциал, а пациентам – получать качественную и своевременную помощь.»',
    },
    products: {
      doctorTitle: 'Платформа для ',
      doctorSpan: 'врача',
      doctorText: 'Единая цифровая среда наблюдения: структурированная картина состояния пациентов между визитами, сигналы риска, очередь внимания и аналитика по охвату, участкам и врачам — вместо разрозненных таблиц, чатов и звонков.',
      watch: 'Смотреть',
      pause: 'Пауза',
      patientTitle: 'Приложение для ',
      patientSpan: 'пациента',
      patientText: 'Понятный ежедневный маршрут: короткие чек-ины, самоконтроль показателей, напоминания и ЗОЖ-кабинеты — курение, алкоголь, питание, активность и эмоциональное здоровье. Пациент не остаётся один между визитами.',
    },
    faq: {
      title: 'Частые вопросы',
      items: [
        {
          id: 1,
          title: 'Для кого предназначен qMed AI?',
          content: 'Для пациентов с хроническими заболеваниями (АГ, ХСН, СД), врачей поликлиник, центров ПМСП, частных клиник, программ управления заболеваниями, корпоративных программ здоровья и региональных проектов диспансерного наблюдения.',
        },
        {
          id: 2,
          title: 'Что получает пациент?',
          content: 'Понятный ежедневный маршрут: чек-ины, напоминания, самоконтроль показателей и сопровождение между визитами. Плюс ЗОЖ-кабинеты — курение, алкоголь, питание, физическая активность и эмоциональное здоровье.',
        },
        {
          id: 3,
          title: 'Что получает врач и поликлиника?',
          content: 'Структурированную картину состояния пациента между визитами, понятные статусы (стабильно / нужно внимание / приоритетно), очередь внимания и аналитику по пациентам, участкам и врачам вместо разрозненных таблиц и звонков.',
        },
        {
          id: 4,
          title: 'Заменяет ли qMed AI врача?',
          content: 'Нет. Платформа не ставит диагноз вместо специалиста. Она помогает пациенту регулярно передавать данные, а врачу — раньше видеть важные изменения и принимать решения на основе более полной картины.',
        },
        {
          id: 5,
          title: 'Насколько быстро можно начать пилот?',
          content: 'Пилот можно начать с компактного сценария: одна группа пациентов, нозология, частота чек-инов, роли и формат реакции врача. Сложная интеграция для старта не обязательна — контур расширяется по мере развития проекта.',
        },
      ],
    },
    news: {
      title: 'СМИ о ',
      subtitle: 'Публикации, интервью и новости о развитии платформы',
      items: [
        { id: 1, title: 'Итоги Astana Smart City: топ-10 стартапов, улучшающих жизнь столицы' },
        { id: 2, title: 'Проект «Тәуелсіздік ұрпақтары» внедряют в поликлиниках страны' },
        { id: 4, title: 'В Алматы представили медицинские технологии для коммерциализации' },
        { id: 5, title: 'Казахстанские стартапы стали победителями гранд-финала Digital Startup Awards' },
      ],
    },
    meta: {
      landingTitle: 'qMed AI — цифровая платформа хронического наблюдения',
      landingDescription: 'qMed AI — цифровая платформа для пациента и медицинской команды: ежедневный самоконтроль, сигналы риска, очередь внимания и аналитика для ПМСП и программ ПУЗ.',
      landingOg: 'Ежедневное цифровое сопровождение пациента и управляемое наблюдение для поликлиники.',
      logoAlt: 'Логотип qMed AI',
      newsTitle: 'Новости qMed AI - гранты, акселерация, публикации',
      newsDescription: 'Новости и публикации о развитии платформы qMed AI: грант акимата Алматы, SGP Life Sciences 2026, резидентство в Astana Hub и КазНМУ.',
    },
    a11y: { menu: 'Меню', close: 'Закрыть', download: 'Скачать qMed AI: ' },
    blog: {
      title: 'Новости ',
      titleEnd: '',
      subtitle: 'Гранты, акселерация, резидентство и экспертные материалы о развитии платформы',
      crumb: 'Новости',
      home: 'Главная',
      all: 'Все новости',
      readMore: 'Читать новость',
      share: 'Поделиться:',
      copy: 'Скопировать ссылку',
      copied: 'Скопировано',
      other: 'Другие ',
      otherSpan: 'новости',
      empty: 'Новостей пока нет',
      showMore: 'Показать ещё',
      loadError: 'Не удалось загрузить новости',
      articleError: 'Не удалось загрузить новость',
      retry: 'Повторить',
    },
    notFound: { title: 'Страница не найдена', text: 'Такой страницы нет. Возможно, адрес изменился.', home: 'На главную' },
    recommendations: {
      title: 'Нас ',
      titleSpan: 'рекомендуют',
      subtitle: 'Рекомендательные письма медицинских организаций',
      letter: 'Рекомендательное письмо',
      read: 'Читать письмо',
      translated: 'Перевод с русского языка',
      version: 'Язык письма',
      zoomIn: 'Увеличить',
      zoomOut: 'Уменьшить',
      prev: 'Предыдущее письмо',
      next: 'Следующее письмо',
      heroLink: 'Нас рекомендуют медорганизации',
      pagesShort: 'стр.',
    },
    team: {
      title: 'Команда ',
      titleSpan: 'qMed AI',
      titleEnd: '',
      subtitle: 'Врачи, инженеры и специалисты по здравоохранению, которые создают платформу',
      crumb: 'Команда',
      prev: 'Назад',
      next: 'Вперёд',
    },
    trust: {
      title: 'Безопасность и ',
      titleSpan: 'соответствие',
      subtitle: 'Платформа прошла проверку информационной безопасности, включена в реестр доверенных цифровых объектов и защищена авторским правом',
      number: '№',
      confirmed: 'Подтверждено',
      since: 'В реестре с {date}',
      validUntil: 'Срок до {date}',
      openDocument: 'Открыть документ',
      download: 'Скачать',
      openNewTab: 'Открыть в новой вкладке',
      zoomIn: 'Увеличить',
      zoomOut: 'Уменьшить',
      note: 'Данные пациентов обрабатываются в соответствии с законодательством РК о персональных данных и информационной безопасности.',
      documents: {
        ib: { title: 'Сертификат информационной безопасности', description: 'Испытания на соответствие требованиям информационной безопасности пройдены' },
        registry: { title: 'Реестр доверенных цифровых объектов', description: 'qMed AI включён в реестр доверенных цифровых объектов' },
        copyright: { title: 'Авторское право на платформу', description: 'Свидетельство о государственной регистрации прав на объект авторского права' },
        ktp: { title: 'Реестр казахстанских товаропроизводителей', description: 'Программное обеспечение qMed AI включено в реестр. Доля внутристрановой ценности (ДВЦ) - 100%' },
        aifc: { title: 'Регистрация в МФЦА (AIFC)', description: 'Частная компания qMed AI Group Ltd. зарегистрирована в Международном финансовом центре «Астана»' },
        astanaHub: { title: 'Резидентство Astana Hub', description: 'Свидетельство о регистрации участника технопарка «Астана Хаб» (ТОО «qBots»)' },
      },
    },
    contactBanner: {
      title: 'Узнайте, как qMed AI поможет вам или вашей организации',
    },
    footer: {
      subtitle: 'Digital chronic care platform',
      description: 'Цифровая платформа для хронического наблюдения, самоконтроля пациентов, приоритизации рисков и управляемой работы медицинской команды.',
      sections: 'Разделы',
      contacts: 'Контакты',
      address: 'Алматы, Кабдолова 22Б',
      rights: '© {year} qMed AI. Все права защищены. ТОО «qBots»',
      documents: 'Документы',
      privacyPolicy: 'Политика конфиденциальности',
      publicOffer: 'Публичная оферта',
    },
    modal: {
      title: 'Связаться с нами',
      description: 'Оставьте контакт — поможем подобрать формат: для пациента, поликлиники, программы наблюдения или пилотного проекта.',
      clinicRole: 'Клиника',
      patientRole: 'Пациент',
      namePlaceholder: 'Организация / ФИО',
      phonePlaceholder: 'Телефон',
      contextPlaceholder: 'Кратко: кто вы и какой вопрос хотите обсудить',
      nameExampleClinic: 'Например: Городская поликлиника №21',
      nameExamplePatient: 'Например: Айгерим Сапарова',
      contextExample: 'Например: хотим подключить пациентов с АГ на участке',
      consentText: 'Нажимая кнопку, я даю согласие на сбор и обработку персональных данных',
      submitBtn: 'Отправить запрос',
      submitting: 'Отправка...',
      successTitle: 'Заявка принята!',
      successSubtitle: 'Спасибо за обращение. Наш менеджер свяжется с вами в ближайшее время.',
      detailsTitle: 'Детали заявки:',
      organizationLabel: 'Организация',
      roleLabel: 'Роль',
      phoneLabel: 'Телефон',
      contextLabel: 'Запрос',
      closeBtn: 'Понятно, закрыть',
      error: 'Не удалось отправить заявку. Попробуйте ещё раз.',
    },
  },
  KZ: {
    header: {
      subtitle: 'Созылмалы ауруларды бақылаудың цифрлық платформасы',
      nav: {
        platform: 'Платформа',
        features: 'Мүмкіндіктер',
        scenarios: 'Сценарийлер',
        faq: 'Сұрақ-жауап',
      },
      discuss: 'Енгізуді талқылау',
      login: 'Кіру',
      loginLong: 'Дәрігер кабинетіне кіру',
    },
    hero: {
      words: ['AI', 'АББ', 'Health', 'Мониторинг', 'Аналитика', 'МСАК', 'Қолдау', 'Бақылау'],
      subtitle: 'Пациент пен медициналық ұйымға арналған цифрлық платформа',
      description: 'qMed AI пациентке күнделікті бақылауда болуға, ал медициналық ұйымға – тәуекелдерді ертерек көріп, уақытылы әрекет етуге көмектеседі.',
      downloadApp: 'Қолданбаны жүктеу',
      patientsCount: 'пациент бізбен бірге',
      grants: {
        presidential: 'Президенттік грант',
        healthMinistry: 'ҚР Денсаулық сақтау министрлігі',
        cardioAssoc: 'ҚР Кардиологтар қауымдастығы',
        rphc: 'Республикалық МСАК орталығы',
        asfendiyarov: 'С.Д. Асфендияров атындағы ҚазҰМУ',
      },
    },
    marquee: 'Пациенттің күнделікті өзін-өзі бақылауы • Тәуекел сигналдары мен назар кезегі • СӨС-кабинеттер: темекі шегу, алкоголь, тамақтану, белсенділік • Медициналық топқа арналған аналитика • ',
    mission: {
      solutionTitle: 'Шешім',
      solutionText: 'Платформа созылмалы жұқпалы емес аурулары (СЖЖ, АГ, ҚД) бар пациенттерге өзін-өзі бақылау мүмкіндігін ашады және медициналық персоналмен өзара әрекеттесуді жеңілдетеді.',
      goalTitle: 'Біздің мақсатымыз',
      goalText: 'Пациенттерге ауруды тиімді өзін-өзі бақылауға мүмкіндік беретін жүйені енгізу, осылайша оның өршуінің алдын алу, госпитализациялар мен өлім-жітім санын азайту.',
    },
    promo: {
      title: 'qMed AI платформасы туралы промо-бейне',
      watchButton: 'Промо-бейнені қарау',
    },
    stats: {
      title: 'Бағдарлама үшін тиімділік',
      description: 'qMed AI созылмалы бақылауды жылдам, ашық және басқарылатын етеді: деректер → тәуекел → назар кезегі → әрекет → нәтиже.',
      item1: 'күнделікті жауаптар автоматты түрде тәуекел аймақтары бойынша бөлінеді',
      item2: 'басымдық контактісі үшін топ пациенттерді жылдам табады',
      item3: 'координаторлар мен медперсоналда қолмен істелетін жұмыс азайды',
      item4: 'пациенттер мәртебесін және бағдарлама динамикасын бақылау',
    },
    founder: {
      name: 'Нұрлан Биімбет',
      title: 'Founder & CEO, qMed AI',
      quote: '«Біз клиникаларға процестерді оңтайландыруға, дәрігерлерге — өз әлеуетін ашуға, ал пациенттерге — сапалы әрі уақытылы көмек алуға көмектесетін цифрлық телемедициналық экожүйені құрамыз.»',
    },
    products: {
      doctorTitle: 'Дәрігерге арналған ',
      doctorSpan: 'платформа',
      doctorText: 'Кездесулер арасындағы бақылаудың бірыңғай цифрлық ортасы: шашыраңқы кестелер, чаттар мен қоңыраулардың орнына пациенттер жағдайының құрылымдық бейнесі, тәуекел сигналдары, назар кезегі және қамту, учаскелер мен дәрігерлер бойынша аналитика.',
      watch: 'Көру',
      pause: 'Кідірту',
      patientTitle: 'Пациентке арналған ',
      patientSpan: 'қолданба',
      patientText: 'Түсінікті күнделікті бағыт: қысқа чек-индер, көрсеткіштерді өзін-өзі бақылау, еске салулар және СӨС-кабинеттер — темекі шегу, алкоголь, тамақтану, белсенділік және эмоционалды денсаулық. Пациент кездесулер арасында жалғыз қалмайды.',
    },
    faq: {
      title: 'Жиі қойылатын сұрақтар',
      items: [
        {
          id: 1,
          title: 'qMed AI кімге арналған?',
          content: 'Созылмалы аурулары бар пациенттерге (АГ, СЖЖ, ҚД), емхана дәрігерлеріне, МСАК орталықтарына, жеке клиникаларға, ауруларды басқару бағдарламаларына және диспансерлік бақылаудың өңірлік жобаларына арналған.',
        },
        {
          id: 2,
          title: 'Пациент не алады?',
          content: 'Түсінікті күнделікті маршрут: чек-индер, еске салулар, көрсеткіштерді өзін-өзі бақылау және кездесулер арасындағы сүйемелдеу. Сонымен қатар СӨС-кабинеттер — темекі шегу, алкоголь, тамақтану, дене белсенділігі және эмоционалды денсаулық.',
        },
        {
          id: 3,
          title: 'Дәрігер мен емхана не алады?',
          content: 'Шашыраңқы кестелер мен қоңыраулардың орнына кездесулер арасындағы пациент жағдайының құрылымдық суретін, түсінікті мәртебелерді (тұрақты / назар аудару керек / басым), назар кезегін және пациенттер, учаскелер мен дәрігерлер бойынша аналитиканы алады.',
        },
        {
          id: 4,
          title: 'qMed AI дәрігерді алмастыра ма?',
          content: 'Жоқ. Платформа маманның орнына диагноз қоймайды. Ол пациентке деректерді жүйелі түрде беруге, ал дәрігерге — маңызды өзгерістерді ерте көріп, толығырақ бейне негізінде шешім қабылдауға көмектеседі.',
        },
        {
          id: 5,
          title: 'Пилотты қаншалықты жылдам бастауға болады?',
          content: 'Пилотты ғылыми-тәжірибелік ықшам сценарийден бастауға болады: пациенттердің бір тобы, нозология, чек-индер жиілігі, рөлдер мен дәрігердің реакция форматы. Бастау үшін күрделі интеграция міндетті емес — жобаның дамуына қарай контур кеңейтіледі.',
        },
      ],
    },
    news: {
      title: 'БАҚ беттеріндегі ',
      subtitle: 'Платформаның дамуы туралы жарияланымдар, сұхбаттар мен жаңалықтар',
      items: [
        { id: 1, title: 'Astana Smart City қорытындысы: елорда өмірін жақсартатын топ-10 стартап' },
        { id: 2, title: '«Тәуелсіздік ұрпақтары» жобасы ел емханаларында енгізілуде' },
        { id: 4, title: 'Алматыда коммерцияландыруға арналған медициналық технологиялар таныстырылды' },
        { id: 5, title: 'Қазақстандық стартаптар Digital Startup Awards гранд-финалының жеңімпаздары атанды' },
      ],
    },
    meta: {
      landingTitle: 'qMed AI - созылмалы ауруларды бақылаудың цифрлық платформасы',
      landingDescription: 'qMed AI - пациент пен медициналық командаға арналған цифрлық платформа: күнделікті өзін-өзі бақылау, қауіп сигналдары, назар аудару кезегі және МСАК пен Ауруларды басқару бағдарламаларына арналған аналитика.',
      landingOg: 'Пациентті күнделікті цифрлық сүйемелдеу және емханаға арналған басқарылатын бақылау.',
      logoAlt: 'qMed AI логотипі',
      newsTitle: 'qMed AI жаңалықтары - гранттар, акселерация, жарияланымдар',
      newsDescription: 'qMed AI платформасының дамуы туралы жаңалықтар мен жарияланымдар: Алматы әкімдігінің гранты, SGP Life Sciences 2026, Astana Hub пен ҚазҰМУ-дағы резиденттік.',
    },
    a11y: { menu: 'Мәзір', close: 'Жабу', download: 'qMed AI жүктеу: ' },
    blog: {
      title: '',
      titleEnd: ' жаңалықтары',
      subtitle: 'Гранттар, акселерация, резиденттік және платформаның дамуы туралы сараптамалық материалдар',
      crumb: 'Жаңалықтар',
      home: 'Басты бет',
      all: 'Барлық жаңалықтар',
      readMore: 'Жаңалықты оқу',
      share: 'Бөлісу:',
      copy: 'Сілтемені көшіру',
      copied: 'Көшірілді',
      other: 'Басқа ',
      otherSpan: 'жаңалықтар',
      empty: 'Әзірге жаңалық жоқ',
      showMore: 'Тағы көрсету',
      loadError: 'Жаңалықтарды жүктеу мүмкін болмады',
      articleError: 'Жаңалықты жүктеу мүмкін болмады',
      retry: 'Қайталау',
    },
    notFound: { title: 'Бет табылмады', text: 'Мұндай бет жоқ. Мекенжайы өзгерген болуы мүмкін.', home: 'Басты бетке' },
    recommendations: {
      title: 'Бізді ',
      titleSpan: 'ұсынады',
      subtitle: 'Медициналық ұйымдардың ұсыным хаттары',
      letter: 'Ұсыным хат',
      read: 'Хатты оқу',
      translated: 'Орыс тілінен аударма',
      version: 'Хаттың тілі',
      zoomIn: 'Үлкейту',
      zoomOut: 'Кішірейту',
      prev: 'Алдыңғы хат',
      next: 'Келесі хат',
      heroLink: 'Бізді ұсынатын медициналық ұйымдар',
      pagesShort: 'бет',
    },
    team: {
      title: '',
      titleSpan: 'qMed AI',
      titleEnd: ' командасы',
      subtitle: 'Платформаны жасайтын дәрігерлер, инженерлер және денсаулық сақтау мамандары',
      crumb: 'Команда',
      prev: 'Артқа',
      next: 'Алға',
    },
    trust: {
      title: 'Қауіпсіздік және ',
      titleSpan: 'сәйкестік',
      subtitle: 'Платформа ақпараттық қауіпсіздік тексеруінен өтті, сенімді цифрлық объектілер тізіліміне енгізілген және авторлық құқықпен қорғалған',
      number: '№',
      confirmed: 'Расталды',
      since: 'Тізілімде: {date} бастап',
      validUntil: '{date} дейін жарамды',
      openDocument: 'Құжатты ашу',
      download: 'Жүктеп алу',
      openNewTab: 'Жаңа қойындыда ашу',
      zoomIn: 'Үлкейту',
      zoomOut: 'Кішірейту',
      note: 'Пациенттердің деректері ҚР дербес деректер және ақпараттық қауіпсіздік туралы заңнамасына сәйкес өңделеді.',
      documents: {
        ib: { title: 'Ақпараттық қауіпсіздік сертификаты', description: 'Ақпараттық қауіпсіздік талаптарына сәйкестік сынақтарынан өтті' },
        registry: { title: 'Сенімді цифрлық объектілер тізілімі', description: 'qMed AI сенімді цифрлық объектілер тізіліміне енгізілген' },
        copyright: { title: 'Платформаға авторлық құқық', description: 'Авторлық құқық объектісіне құқықтарды мемлекеттік тіркеу туралы куәлік' },
        ktp: { title: 'Қазақстандық тауар өндірушілер тізілімі', description: 'qMed AI бағдарламалық жасақтамасы тізілімге енгізілген. Елішілік құндылық үлесі - 100%' },
        aifc: { title: 'АХҚО-да (AIFC) тіркелу', description: 'qMed AI Group Ltd. жеке компаниясы «Астана» халықаралық қаржы орталығында тіркелген' },
        astanaHub: { title: 'Astana Hub резиденттігі', description: '«Астана Хаб» технопаркінің қатысушысын тіркеу туралы куәлік («qBots» ЖШС)' },
      },
    },
    contactBanner: {
      title: 'qMed AI сізге немесе ұйымыңызға қалай көмектесетінін біліңіз',
    },
    footer: {
      subtitle: 'Созылмалы ауруларды бақылаудың цифрлық платформасы',
      description: 'Созылмалы бақылау, пациенттердің өзін-өзі бақылауы, тәуекелдерді басымдыққа алу және медициналық топтың басқарылатын жұмысына арналған цифрлық платформа.',
      sections: 'Бөлімдер',
      contacts: 'Байланыстар',
      address: 'Алматы, Қабдолов 22Б',
      rights: '© {year} qMed AI. Барлық құқықтар қорғалған. «qBots» ЖШС',
      documents: 'Құжаттар',
      privacyPolicy: 'Құпиялық саясаты',
      publicOffer: 'Жария оферта',
    },
    modal: {
      title: 'Бізбен байланысу',
      description: 'Байланысыңызды қалдырыңыз — форматты таңдауға көмектесеміз: пациентке, емханаға, бақылау бағдарламасына немесе пилоттық жобаға.',
      clinicRole: 'Клиника',
      patientRole: 'Пациент',
      namePlaceholder: 'Ұйым / Т.А.Ә.',
      phonePlaceholder: 'Телефон',
      contextPlaceholder: 'Қысқаша: сіз кемсіз және қандай сұрақты талқылағыңыз келеді',
      nameExampleClinic: 'Мысалы: №21 қалалық емхана',
      nameExamplePatient: 'Мысалы: Айгерім Сапарова',
      contextExample: 'Мысалы: учаскедегі АГ бар пациенттерді қосқымыз келеді',
      consentText: 'Түймені басу арқылы мен жеке деректерді жинауға және өңдеуге келісім беремін',
      submitBtn: 'Сұранымды жіберу',
      submitting: 'Жіберілуде...',
      successTitle: 'Өтінім қабылданды!',
      successSubtitle: 'Өтінішіңізге рақмет. Менеджеріміз жақын арада сізбен хабарласады.',
      detailsTitle: 'Өтінім мәліметтері:',
      organizationLabel: 'Ұйым',
      roleLabel: 'Рөлі',
      phoneLabel: 'Телефон',
      contextLabel: 'Сұраным',
      closeBtn: 'Түсінікті, жабу',
      error: 'Өтінімді жіберу мүмкін болмады. Қайталап көріңіз.',
    },
  },
  EN: {
    header: {
      subtitle: 'Digital chronic care platform',
      nav: {
        platform: 'Platform',
        features: 'Features',
        scenarios: 'Scenarios',
        faq: 'FAQ',
      },
      discuss: 'Discuss implementation',
      login: 'Log in',
      loginLong: 'Doctor portal login',
    },
    hero: {
      words: ['AI', 'DMP', 'Health', 'Monitoring', 'Analytics', 'PHC', 'Support', 'Control'],
      subtitle: 'Digital platform for patients and healthcare organizations',
      description: 'qMed AI helps patients stay monitored every day, while enabling healthcare organizations to detect risks early and respond in time.',
      downloadApp: 'Download app',
      patientsCount: 'patients already with us',
      grants: {
        presidential: 'Presidential Grant',
        healthMinistry: 'Ministry of Healthcare of the RK',
        cardioAssoc: 'Association of Cardiologists of the RK',
        rphc: 'Republican PHC Centre',
        asfendiyarov: 'Asfendiyarov KazNMU',
      },
    },
    marquee: 'Daily patient self-monitoring • Risk signals & attention queue • Healthy lifestyle hubs: smoking, alcohol, nutrition, activity • Analytics for the medical team • ',
    mission: {
      solutionTitle: 'Solution',
      solutionText: 'The platform gives patients access to self-monitoring for chronic non-communicable diseases (CHF, HTN, DM) and streamlines interaction with medical staff.',
      goalTitle: 'Our Goal',
      goalText: 'To implement a system that empowers patients to effectively self-manage their condition, preventing disease progression and reducing hospitalizations and mortality.',
    },
    promo: {
      title: 'Promo video about the qMed AI platform',
      watchButton: 'Watch promo video',
    },
    stats: {
      title: 'Program Impact',
      description: 'qMed AI makes chronic care faster, more transparent, and manageable: data → risk → attention queue → action → result.',
      item1: 'of daily responses are automatically sorted by risk zones',
      item2: 'faster identification of patients for priority contact',
      item3: 'less manual routine for coordinators and medical staff',
      item4: 'monitoring of patient statuses and program dynamics',
    },
    founder: {
      name: 'Nurlan Biimbet',
      title: 'Founder & CEO, qMed AI',
      quote: '“We are building a digital telemedicine ecosystem that helps clinics optimize processes, empowers doctors to unlock their potential, and enables patients to receive timely, high-quality care.”',
    },
    products: {
      doctorTitle: 'Platform for ',
      doctorSpan: 'doctors',
      doctorText: 'A unified digital care environment: a structured view of patient health between visits, risk signals, an attention queue, and analytics across coverage, districts, and doctors — instead of scattered spreadsheets, chats, and calls.',
      watch: 'Watch',
      pause: 'Pause',
      patientTitle: 'App for ',
      patientSpan: 'patients',
      patientText: 'A clear daily routine: short check-ins, vital sign self-monitoring, reminders, and healthy lifestyle hubs — smoking, alcohol, nutrition, physical activity, and mental wellbeing. Patients are never left alone between visits.',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          id: 1,
          title: 'Who is qMed AI designed for?',
          content: 'For patients with chronic conditions (HTN, CHF, DM), polyclinic doctors, primary healthcare centers (PHC), private clinics, disease management programs (DMP), corporate wellness programs, and regional outpatient monitoring projects.',
        },
        {
          id: 2,
          title: 'What does the patient get?',
          content: 'A clear daily pathway: check-ins, reminders, self-monitoring of health metrics, and support between visits. Plus healthy lifestyle hubs covering smoking, alcohol, nutrition, physical activity, and emotional health.',
        },
        {
          id: 3,
          title: 'What do doctors and clinics get?',
          content: 'A structured overview of patient status between visits, clear risk statuses (stable / needs attention / priority), an attention queue, and analytics across patients, districts, and doctors instead of fragmented spreadsheets and calls.',
        },
        {
          id: 4,
          title: 'Does qMed AI replace a doctor?',
          content: 'No. The platform does not diagnose conditions in place of a specialist. It helps patients submit data regularly and enables doctors to spot critical changes earlier and make informed decisions based on a fuller clinical picture.',
        },
        {
          id: 5,
          title: 'How quickly can a pilot be launched?',
          content: 'A pilot can start with a compact scenario: a single patient group, condition, check-in frequency, team roles, and doctor response workflow. Complex integration is not required to start — the scope expands as the project grows.',
        },
      ],
    },
    news: {
      title: 'Media about ',
      subtitle: 'Publications, interviews, and news about the platform’s development',
      items: [
        { id: 1, title: 'Astana Smart City Results: Top 10 Startups Improving Capital Life' },
        { id: 2, title: '“Tauelsizdik Urpaqtary” Project Implemented in Clinics Nationwide' },
        { id: 4, title: 'Medical Technologies for Commercialization Presented in Almaty' },
        { id: 5, title: 'Kazakhstani Startups Win the Grand Final of Digital Startup Awards' },
      ],
    },
    meta: {
      landingTitle: 'qMed AI - digital chronic care platform',
      landingDescription: 'qMed AI is a digital platform for patients and care teams: daily self-monitoring, risk signals, an attention queue and analytics for primary care and disease management programs.',
      landingOg: 'Daily digital support for patients and managed monitoring for clinics.',
      logoAlt: 'qMed AI logo',
      newsTitle: 'qMed AI news - grants, acceleration, publications',
      newsDescription: 'News and publications about the qMed AI platform: Almaty city grant, SGP Life Sciences 2026, residency in Astana Hub and KazNMU.',
    },
    a11y: { menu: 'Menu', close: 'Close', download: 'Download qMed AI: ' },
    blog: {
      title: '',
      titleEnd: ' news',
      subtitle: 'Grants, acceleration, residency and expert articles about the platform’s development',
      crumb: 'News',
      home: 'Home',
      all: 'All news',
      readMore: 'Read more',
      share: 'Share:',
      copy: 'Copy link',
      copied: 'Copied',
      other: 'More ',
      otherSpan: 'news',
      empty: 'No news yet',
      showMore: 'Show more',
      loadError: 'Failed to load news',
      articleError: 'Failed to load the article',
      retry: 'Try again',
    },
    notFound: { title: 'Page not found', text: 'This page doesn’t exist. The address may have changed.', home: 'Go to homepage' },
    recommendations: {
      title: 'Recommended by ',
      titleSpan: 'healthcare organizations',
      subtitle: 'Letters of recommendation from healthcare organizations',
      letter: 'Letter of recommendation',
      read: 'Read the letter',
      translated: 'Translated from Russian',
      version: 'Letter language',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      prev: 'Previous letter',
      next: 'Next letter',
      heroLink: 'Recommended by healthcare organizations',
      pagesShort: 'pages',
    },
    team: {
      title: 'The team behind ',
      titleSpan: 'qMed AI',
      titleEnd: '',
      subtitle: 'Physicians, engineers and healthcare experts building the platform',
      crumb: 'Team',
      prev: 'Previous',
      next: 'Next',
    },
    trust: {
      title: 'Security & ',
      titleSpan: 'compliance',
      subtitle: 'The platform has passed information security certification, is listed in the registry of trusted digital objects and is protected by copyright',
      number: 'No.',
      confirmed: 'Verified',
      since: 'Listed since {date}',
      validUntil: 'Valid until {date}',
      openDocument: 'View document',
      download: 'Download',
      openNewTab: 'Open in new tab',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      note: 'Patient data is processed in line with Kazakhstan’s personal data and information security legislation.',
      documents: {
        ib: { title: 'Information security certificate', description: 'Passed information security compliance testing' },
        registry: { title: 'Registry of trusted digital objects', description: 'qMed AI is listed in the registry of trusted digital objects' },
        copyright: { title: 'Platform copyright', description: 'Certificate of state registration of copyright' },
        ktp: { title: 'Register of Kazakhstani manufacturers', description: 'qMed AI software is listed in the register. In-country value share: 100%' },
        aifc: { title: 'AIFC registration', description: 'Private company qMed AI Group Ltd. is registered in the Astana International Financial Centre' },
        astanaHub: { title: 'Astana Hub residency', description: 'Certificate of registration as a participant of Astana Hub technopark (qBots LLP)' },
      },
    },
    contactBanner: {
      title: 'Discover how qMed AI can help you or your organization',
    },
    footer: {
      subtitle: 'Digital chronic care platform',
      description: 'Digital platform for chronic care monitoring, patient self-management, risk prioritization, and coordinated medical team workflows.',
      sections: 'Sections',
      contacts: 'Contacts',
      address: 'Almaty, Kabdolov St. 22B',
      rights: '© {year} qMed AI. All rights reserved. qBots LLP',
      documents: 'Documents',
      privacyPolicy: 'Privacy Policy',
      publicOffer: 'Public Offer',
    },
    modal: {
      title: 'Contact Us',
      description: 'Leave your contact details — we will help find the right format for a patient, clinic, monitoring program, or pilot project.',
      clinicRole: 'Clinic',
      patientRole: 'Patient',
      namePlaceholder: 'Organization / Full Name',
      phonePlaceholder: 'Phone number',
      contextPlaceholder: 'Briefly: who you are and what you would like to discuss',
      nameExampleClinic: 'For example: City Polyclinic No. 21',
      nameExamplePatient: 'For example: Aigerim Saparova',
      contextExample: 'For example: we want to enrol patients with hypertension',
      consentText: 'By clicking the button, I consent to the collection and processing of personal data',
      submitBtn: 'Send request',
      submitting: 'Sending...',
      successTitle: 'Request received!',
      successSubtitle: 'Thank you for reaching out. Our manager will contact you shortly.',
      detailsTitle: 'Request details:',
      organizationLabel: 'Organization',
      roleLabel: 'Role',
      phoneLabel: 'Phone',
      contextLabel: 'Inquiry',
      closeBtn: 'Got it, close',
      error: 'Failed to send request. Please try again.',
    },
  },
}
