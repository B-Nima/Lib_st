// Моковые данные для дашборда «Аналитика библиотечной деятельности»
// Данные основаны на типичной вузовской библиотеке (~15000 студентов, ~50 факультетов/кафедр)

export const kpiCards = {
  activeUsers: 8742,
  activeUsersChange: 5.3,
  loansPerStudent: 3.8,
  loansPerStudentChange: -2.1,
  curriculumCoverage: 78.4,
  curriculumCoverageChange: 4.2,
  zeroResultRate: 12.7,
  zeroResultRateChange: -1.8,
  costPerUse: 14.2,
  costPerUseChange: -8.5,
};

export const monthlyTrends = [
  { month: 'Сен', activeUsers: 7200, loans: 28500, searches: 15400, sessions: 32100 },
  { month: 'Окт', activeUsers: 8100, loans: 31200, searches: 17800, sessions: 35600 },
  { month: 'Ноя', activeUsers: 8500, loans: 29800, searches: 16200, sessions: 33400 },
  { month: 'Дек', activeUsers: 7800, loans: 26400, searches: 18900, sessions: 38200 },
  { month: 'Янв', activeUsers: 6900, loans: 22100, searches: 14300, sessions: 29800 },
  { month: 'Фев', activeUsers: 8300, loans: 30500, searches: 16800, sessions: 34100 },
  { month: 'Мар', activeUsers: 8742, loans: 32100, searches: 17200, sessions: 36500 },
];

export const alerts = [
  { type: 'warning', text: 'Рост нулевых запросов в OPAC (+18% за месяц)', icon: 'alert' },
  { type: 'danger', text: 'Падение использования ЭБС «Юрайт» на 23%', icon: 'down' },
  { type: 'info', text: '5 дисциплин без покрытия фондом на факультете экономики', icon: 'book' },
  { type: 'success', text: 'Рост активных пользователей на 5.3% к прошлому месяцу', icon: 'up' },
];

// Экран 2: Пользователи и спрос
export const facultyData = [
  { faculty: 'Информатика и ИТ', students: 1850, active: 1620, loansPerStudent: 4.2, category: 'technical' },
  { faculty: 'Экономика', students: 2100, active: 1780, loansPerStudent: 3.9, category: 'economic' },
  { faculty: 'Юриспруденция', students: 1650, active: 1420, loansPerStudent: 5.1, category: 'humanities' },
  { faculty: 'Филология', students: 980, active: 890, loansPerStudent: 6.3, category: 'humanities' },
  { faculty: 'Инженерный', students: 2200, active: 1540, loansPerStudent: 3.1, category: 'technical' },
  { faculty: 'Педагогический', students: 1400, active: 1120, loansPerStudent: 4.8, category: 'humanities' },
  { faculty: 'Естественных наук', students: 1300, active: 980, loansPerStudent: 3.5, category: 'technical' },
  { faculty: 'Медицинский', students: 1800, active: 1392, loansPerStudent: 4.0, category: 'technical' },
  { faculty: 'Менеджмент', students: 1100, active: 820, loansPerStudent: 3.2, category: 'economic' },
  { faculty: 'История', students: 620, active: 510, loansPerStudent: 5.8, category: 'humanities' },
];

export const educationLevelData = [
  { level: 'Бакалавриат', count: 10200, active: 7800, percentage: 76.5 },
  { level: 'Магистратура', count: 2400, active: 1920, percentage: 80.0 },
  { level: 'Аспирантура', count: 380, active: 340, percentage: 89.5 },
  { level: 'ППС', count: 820, active: 682, percentage: 83.2 },
];

export const heatmapData = [
  { faculty: 'Информатика', sen: 85, okt: 92, noy: 88, dek: 78, yan: 72, feb: 90, mar: 94 },
  { faculty: 'Экономика', sen: 80, okt: 88, noy: 85, dek: 75, yan: 68, feb: 86, mar: 89 },
  { faculty: 'Юриспруденция', sen: 82, okt: 90, noy: 87, dek: 80, yan: 74, feb: 88, mar: 91 },
  { faculty: 'Филология', sen: 88, okt: 94, noy: 91, dek: 85, yan: 80, feb: 92, mar: 95 },
  { faculty: 'Инженерный', sen: 72, okt: 78, noy: 75, dek: 68, yan: 60, feb: 76, mar: 80 },
  { faculty: 'Педагогический', sen: 78, okt: 85, noy: 82, dek: 74, yan: 69, feb: 83, mar: 86 },
  { faculty: 'Ест. науки', sen: 70, okt: 76, noy: 73, dek: 65, yan: 58, feb: 74, mar: 78 },
  { faculty: 'Медицинский', sen: 75, okt: 82, noy: 79, dek: 72, yan: 66, feb: 80, mar: 84 },
];

export const invisibleGroups = [
  { group: 'Студенты заочной формы (ИТ)', count: 340, lastActivity: 'Более 6 мес.' },
  { group: 'Аспиранты исторического факультета', count: 12, lastActivity: 'Более 4 мес.' },
  { group: 'ППС инженерного факультета (совместители)', count: 28, lastActivity: 'Более 3 мес.' },
  { group: 'Студенты 1 курса магистратуры (менеджмент)', count: 85, lastActivity: 'Более 2 мес.' },
];

// Экран 3: Фонд и учебные планы
export const disciplineMatrix = [
  { discipline: 'Базы данных', dept: 'Информатика', declared: 12, inFund: 10, used: 7, coverage: 83, usage: 58 },
  { discipline: 'Программирование', dept: 'Информатика', declared: 18, inFund: 16, used: 14, coverage: 89, usage: 78 },
  { discipline: 'Макроэкономика', dept: 'Экономика', declared: 15, inFund: 13, used: 9, coverage: 87, usage: 60 },
  { discipline: 'Гражданское право', dept: 'Юриспруденция', declared: 22, inFund: 20, used: 18, coverage: 91, usage: 82 },
  { discipline: 'Русский язык', dept: 'Филология', declared: 14, inFund: 14, used: 12, coverage: 100, usage: 86 },
  { discipline: 'Сопротивление материалов', dept: 'Инженерный', declared: 8, inFund: 5, used: 3, coverage: 63, usage: 38 },
  { discipline: 'Педагогика', dept: 'Педагогический', declared: 10, inFund: 9, used: 7, coverage: 90, usage: 70 },
  { discipline: 'Фармакология', dept: 'Медицинский', declared: 16, inFund: 12, used: 8, coverage: 75, usage: 50 },
  { discipline: 'Маркетинг', dept: 'Менеджмент', declared: 11, inFund: 8, used: 4, coverage: 73, usage: 36 },
  { discipline: 'История России', dept: 'История', declared: 20, inFund: 19, used: 17, coverage: 95, usage: 85 },
];

export const gapIndexByFaculty = [
  { faculty: 'Инженерный', gapIndex: 37, declared: 45, inFund: 32, used: 18 },
  { faculty: 'Менеджмент', gapIndex: 34, declared: 38, inFund: 28, used: 14 },
  { faculty: 'Медицинский', gapIndex: 28, declared: 52, inFund: 40, used: 24 },
  { faculty: 'Ест. науки', gapIndex: 25, declared: 35, inFund: 27, used: 16 },
  { faculty: 'Информатика', gapIndex: 18, declared: 60, inFund: 52, used: 38 },
  { faculty: 'Экономика', gapIndex: 15, declared: 48, inFund: 42, used: 29 },
  { faculty: 'Педагогический', gapIndex: 12, declared: 30, inFund: 27, used: 21 },
  { faculty: 'Юриспруденция', gapIndex: 10, declared: 55, inFund: 50, used: 42 },
  { faculty: 'Филология', gapIndex: 8, declared: 28, inFund: 28, used: 24 },
  { faculty: 'История', gapIndex: 6, declared: 40, inFund: 38, used: 34 },
];

export const topUnmetDemand = [
  { discipline: 'Сопротивление материалов', faculty: 'Инженерный', students: 420, declared: 8, available: 3, gap: 5 },
  { discipline: 'Цифровой маркетинг', faculty: 'Менеджмент', students: 280, declared: 11, available: 4, gap: 7 },
  { discipline: 'Клиническая фармакология', faculty: 'Медицинский', students: 380, declared: 16, available: 8, gap: 8 },
  { discipline: 'Материаловедение', faculty: 'Инженерный', students: 350, declared: 6, available: 2, gap: 4 },
  { discipline: 'Финансовый анализ', faculty: 'Экономика', students: 310, declared: 9, available: 5, gap: 4 },
  { discipline: 'Нейросетевые технологии', faculty: 'Информатика', students: 220, declared: 7, available: 3, gap: 4 },
  { discipline: 'Экологическое право', faculty: 'Юриспруденция', students: 190, declared: 5, available: 2, gap: 3 },
  { discipline: 'Биофизика', faculty: 'Ест. науки', students: 260, declared: 8, available: 4, gap: 4 },
];

// Экран 4: Электронные ресурсы и OPAC
export const searchFunnel = [
  { stage: 'Поисковые запросы', count: 17200, percentage: 100 },
  { stage: 'Результаты найдены', count: 15020, percentage: 87.3 },
  { stage: 'Клик по результату', count: 9840, percentage: 57.2 },
  { stage: 'Открытие документа', count: 6720, percentage: 39.1 },
  { stage: 'Скачивание/просмотр', count: 4180, percentage: 24.3 },
];

export const zeroResultByMonth = [
  { month: 'Сен', rate: 10.2, count: 1570 },
  { month: 'Окт', rate: 11.5, count: 2047 },
  { month: 'Ноя', rate: 11.8, count: 1912 },
  { month: 'Дек', rate: 13.4, count: 2533 },
  { month: 'Янв', rate: 12.1, count: 1730 },
  { month: 'Фев', rate: 12.9, count: 2167 },
  { month: 'Мар', rate: 12.7, count: 2184 },
];

export const topZeroQueries = [
  { query: 'нейросетевые технологии в образовании', count: 87 },
  { query: 'цифровая трансформация библиотек 2024', count: 72 },
  { query: 'квантовые вычисления учебник', count: 65 },
  { query: 'устойчивое развитие SDG библиотека', count: 58 },
  { query: 'блокчейн в документообороте', count: 51 },
  { query: 'big data library analytics', count: 48 },
  { query: 'искусственный интеллект каталогизация', count: 44 },
  { query: 'green library sustainable', count: 39 },
  { query: 'data management plan', count: 35 },
  { query: 'открытая наука open science', count: 32 },
];

export const databaseUsage = [
  { name: 'eLIBRARY', sessions: 12400, downloads: 8900, cost: 0, cpu: 0, change: 3.2 },
  { name: 'КиберЛенинка', sessions: 8200, downloads: 6100, cost: 0, cpu: 0, change: 12.5 },
  { name: 'Юрайт', sessions: 5600, downloads: 3200, cost: 285000, cpu: 89.1, change: -23.0 },
  { name: 'Лань', sessions: 4800, downloads: 2900, cost: 320000, cpu: 110.3, change: -5.2 },
  { name: 'Znanium', sessions: 3900, downloads: 2100, cost: 195000, cpu: 92.9, change: 1.8 },
  { name: 'IPR Books', sessions: 3200, downloads: 1800, cost: 240000, cpu: 133.3, change: -8.7 },
  { name: 'Scopus', sessions: 2100, downloads: 1400, cost: 580000, cpu: 414.3, change: 7.4 },
  { name: 'Web of Science', sessions: 1800, downloads: 1200, cost: 520000, cpu: 433.3, change: 4.1 },
];

// Экран 5: Устойчивость и эффективность
export const costPerUseTrend = [
  { month: 'Сен', yurt: 95, lan: 115, znanium: 88, ipr: 140 },
  { month: 'Окт', yurt: 88, lan: 108, znanium: 85, ipr: 135 },
  { month: 'Ноя', yurt: 92, lan: 112, znanium: 90, ipr: 138 },
  { month: 'Дек', yurt: 105, lan: 120, znanium: 95, ipr: 145 },
  { month: 'Янв', yurt: 98, lan: 110, znanium: 88, ipr: 132 },
  { month: 'Фев', yurt: 91, lan: 108, znanium: 86, ipr: 130 },
  { month: 'Мар', yurt: 89, lan: 110, znanium: 93, ipr: 133 },
];

export const unusedResources = [
  { name: 'Консультант+: Архив', cost: 85000, lastUsed: '6 мес. назад', sessions: 12 },
  { name: 'Springer Link (пакет B)', cost: 320000, lastUsed: '4 мес. назад', sessions: 45 },
  { name: 'Гарант: Международное право', cost: 65000, lastUsed: '5 мес. назад', sessions: 8 },
  { name: 'EBSCO (Humanities)', cost: 180000, lastUsed: '3 мес. назад', sessions: 28 },
];

export const sdgMatrix = [
  { sdg: 'ЦУР 4: Качественное образование', metrics: ['Покрытие дисциплин', 'Выдачи на студента', 'Доступность ЭР'], decision: 'Расширение фонда по приоритетным дисциплинам' },
  { sdg: 'ЦУР 9: Инновации и инфраструктура', metrics: ['Цифровизация OPAC', 'Использование ЭБС', 'Cost-per-use'], decision: 'Инвестиции в электронную инфраструктуру' },
  { sdg: 'ЦУР 11: Устойчивые города', metrics: ['Удалённый доступ', 'Электронные выдачи', 'Зелёные инициативы'], decision: 'Развитие удалённого обслуживания' },
  { sdg: 'ЦУР 16: Институциональное развитие', metrics: ['Прозрачность данных', 'Регулярность обновлений', 'Ролевой доступ'], decision: 'Укрепление governance библиотечных данных' },
];

export const governanceData = {
  dataSources: [
    { name: 'ILS (Koha)', status: 'active', lastUpdate: '2026-03-15', frequency: 'Еженедельно' },
    { name: 'OPAC логи', status: 'active', lastUpdate: '2026-03-15', frequency: 'Еженедельно' },
    { name: 'Логи ЭР/ЭБС', status: 'active', lastUpdate: '2026-03-14', frequency: 'Еженедельно' },
    { name: 'Учебные планы', status: 'active', lastUpdate: '2026-02-01', frequency: 'Ежесеместрово' },
  ],
  limitations: [
    'Данные по заочной форме обучения неполные (отсутствуют логи сессий)',
    'Маппинг дисциплин ↔ ресурсы выполнен на 78% (остальное — ручная сверка)',
    'Логи OPAC не включают мобильное приложение',
    'Cost-per-use рассчитан без учёта инфраструктурных затрат',
  ],
};

// Навигация
export const navItems = [
  { id: 'overview', label: 'Сводный экран', icon: 'LayoutDashboard' },
  { id: 'users', label: 'Пользователи и спрос', icon: 'Users' },
  { id: 'fund', label: 'Фонд и учебные планы', icon: 'BookOpen' },
  { id: 'eresources', label: 'Электронные ресурсы', icon: 'Monitor' },
  { id: 'sustainability', label: 'Устойчивость', icon: 'Leaf' },
  { id: 'methodology', label: 'Методический комментарий', icon: 'FileText' },
];
