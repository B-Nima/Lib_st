import { FileText, ArrowRight, BookOpen, Users, Monitor, Leaf } from 'lucide-react';

const cases = [
  {
    icon: BookOpen,
    title: 'Кейс 1: Учебный план — библиотечный фонд',
    color: 'blue',
    steps: [
      {
        input: 'Учебные планы и силлабусы (заявленная литература по дисциплинам)',
        method: 'Сопоставление: дисциплина → заявленная литература → наличие в фонде → фактические выдачи',
        output: 'Матрица покрытия, индекс разрыва, топ дисциплин с неудовлетворённым спросом',
        decision: 'Приоритетное комплектование фонда по дисциплинам с высоким индексом разрыва; перераспределение дублетных экземпляров',
      },
    ],
    theses: [
      'Методология «заявлено → есть → используется» позволяет перейти от интуитивного комплектования к data-driven решениям',
      'Индекс разрыва — интегральный показатель, объединяющий данные учебного управления, фонда и статистики выдач',
      'Сегментация по факультетам выявляет системные перекосы: инженерные дисциплины хронически недообеспечены',
      'Результат может быть напрямую увязан с бюджетом комплектования: ₽ на студента в разрезе дисциплин',
    ],
  },
  {
    icon: Monitor,
    title: 'Кейс 2: Аналитика электронных ресурсов и OPAC',
    color: 'green',
    steps: [
      {
        input: 'Логи OPAC (поисковые запросы, клики) + логи ЭБС (сессии, загрузки) + финансовые данные подписок',
        method: 'Построение воронки поиска; расчёт cost-per-use; анализ нулевых запросов; кластеризация сессий',
        output: 'Воронка конверсии, рейтинг ЭБС по эффективности, топ запросов без результатов',
        decision: 'Оптимизация портфеля подписок (отказ от неэффективных); улучшение метаданных для снижения доли нулевых запросов',
      },
    ],
    theses: [
      'Воронка поиска выявляет системные точки отказа: 30% пользователей уходят после получения результатов',
      'Cost-per-use — ключевой показатель для обоснования подписок перед администрацией вуза',
      'Нулевые запросы — индикатор разрыва между информационными потребностями и возможностями фонда',
      'Связка «запрос → отсутствие → обращение к альтернативам» показывает реальный, а не декларируемый спрос',
    ],
  },
];

const colorStyles: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', badge: 'bg-blue-100 text-blue-700' },
  green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', badge: 'bg-green-100 text-green-700' },
};

export default function Methodology() {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Методический комментарий для доклада</h3>
            <p className="text-sm text-gray-600 mt-1">
              Демонстрация методологии «данные → метод → решение» на примере двух ключевых кейсов.
              Материалы предназначены для использования в докладе на семинаре «Библиотека будущего сегодня».
            </p>
          </div>
        </div>
      </div>

      {/* Pipeline diagram */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Сквозная методология: Вход → Метод → Выход → Решение</h3>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { label: 'ILS / OPAC / ЭБС', sub: 'Сырые данные', color: 'bg-gray-100 text-gray-800' },
            { label: 'ETL + очистка', sub: 'Обработка', color: 'bg-blue-100 text-blue-800' },
            { label: 'Модель данных', sub: 'Витрины', color: 'bg-indigo-100 text-indigo-800' },
            { label: 'Метрики и KPI', sub: 'Аналитика', color: 'bg-purple-100 text-purple-800' },
            { label: 'Дашборд', sub: 'Визуализация', color: 'bg-green-100 text-green-800' },
            { label: 'Управленческое решение', sub: 'Действие', color: 'bg-orange-100 text-orange-800' },
          ].map((step, i, arr) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`px-3 py-2 rounded-lg text-center ${step.color}`}>
                <p className="text-xs font-bold">{step.label}</p>
                <p className="text-xs opacity-70">{step.sub}</p>
              </div>
              {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />}
            </div>
          ))}
        </div>
      </div>

      {/* Cases */}
      {cases.map((c, ci) => {
        const Icon = c.icon;
        const colors = colorStyles[c.color];
        return (
          <div key={ci} className={`rounded-xl border ${colors.border} ${colors.bg} p-5`}>
            <div className="flex items-center gap-3 mb-4">
              <Icon className={`w-5 h-5 ${colors.text}`} />
              <h3 className={`text-sm font-bold ${colors.text}`}>{c.title}</h3>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5">
              {[
                { label: 'Вход (данные)', value: c.steps[0].input },
                { label: 'Метод', value: c.steps[0].method },
                { label: 'Выход (метрики)', value: c.steps[0].output },
                { label: 'Решение', value: c.steps[0].decision },
              ].map((step, i) => (
                <div key={i} className="bg-white rounded-lg p-3 border border-gray-100 shadow-sm">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">{step.label}</p>
                  <p className="text-xs text-gray-700 leading-relaxed">{step.value}</p>
                </div>
              ))}
            </div>

            {/* Theses */}
            <div>
              <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Ключевые тезисы для доклада:</p>
              <div className="space-y-2">
                {c.theses.map((thesis, i) => (
                  <div key={i} className="flex items-start gap-2 bg-white rounded-lg p-2.5 border border-gray-100">
                    <span className={`w-5 h-5 rounded-full ${colors.badge} text-xs font-bold flex items-center justify-center shrink-0 mt-0.5`}>
                      {i + 1}
                    </span>
                    <p className="text-xs text-gray-700 leading-relaxed">{thesis}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}

      {/* Regulation */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">📋 Регламент обновления и ответственные</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-xs font-bold text-gray-700">Периодичность обновления</p>
              <ul className="mt-2 space-y-1.5 text-xs text-gray-600">
                <li className="flex justify-between"><span>ILS (Koha)</span><span className="font-medium">Еженедельно</span></li>
                <li className="flex justify-between"><span>OPAC логи</span><span className="font-medium">Еженедельно</span></li>
                <li className="flex justify-between"><span>Логи ЭР/ЭБС</span><span className="font-medium">Еженедельно</span></li>
                <li className="flex justify-between"><span>Учебные планы</span><span className="font-medium">Ежесеместрово</span></li>
              </ul>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-xs font-bold text-gray-700">Целевой режим (Фаза 2)</p>
              <p className="text-xs text-gray-600 mt-1">Ежедневное обновление всех источников с автоматическими уведомлениями об ошибках ETL</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-xs font-bold text-gray-700">Ответственные</p>
              <ul className="mt-2 space-y-1.5 text-xs text-gray-600">
                <li className="flex justify-between"><span>Владелец данных (Data Steward)</span><span className="font-medium">Зам. директора по развитию</span></li>
                <li className="flex justify-between"><span>ETL и инфраструктура</span><span className="font-medium">ИТ-подразделение</span></li>
                <li className="flex justify-between"><span>Методология</span><span className="font-medium">Эксперт-методист</span></li>
                <li className="flex justify-between"><span>Контроль качества</span><span className="font-medium">Библиотекарь-аналитик</span></li>
              </ul>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-xs font-bold text-gray-700">Связь с устойчивым развитием</p>
              <p className="text-xs text-gray-600 mt-1">Эффективность (SDG 9), доступность (SDG 4), прозрачность (SDG 16), инклюзивность (SDG 11)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Phase 2 roadmap */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">🚀 План развития: Фаза 2</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: BookOpen, title: 'Репозиторий', desc: 'DSpace: скачивания, коллекции, авторы', status: 'Запланировано' },
            { icon: Users, title: 'Сайт библиотеки', desc: 'Matomo: посещения, разделы, источники', status: 'Запланировано' },
            { icon: Monitor, title: 'Научная аналитика', desc: 'eLibrary, Scopus, ORCID: публикации', status: 'Исследование' },
            { icon: Leaf, title: 'Обращения', desc: 'Служба поддержки: тематика, сроки', status: 'Исследование' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <Icon className="w-5 h-5 text-gray-500 mb-2" />
                <p className="text-sm font-bold text-gray-800">{item.title}</p>
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                <span className="inline-block mt-2 px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700">
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
