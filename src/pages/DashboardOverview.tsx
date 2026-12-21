import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { AlertTriangle, TrendingDown, BookOpen, TrendingUp } from 'lucide-react';
import KpiCard from '../components/KpiCard';
import { kpiCards, monthlyTrends, alerts } from '../data/mockData';

const alertIcons: Record<string, React.ElementType> = {
  alert: AlertTriangle,
  down: TrendingDown,
  book: BookOpen,
  up: TrendingUp,
};

const alertColors: Record<string, string> = {
  warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  danger: 'bg-red-50 border-red-200 text-red-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800',
  success: 'bg-green-50 border-green-200 text-green-800',
};

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KpiCard
          title="Активные пользователи"
          value={kpiCards.activeUsers}
          change={kpiCards.activeUsersChange}
          color="blue"
          description="Уникальные за период"
        />
        <KpiCard
          title="Выдачи на студента"
          value={kpiCards.loansPerStudent}
          change={kpiCards.loansPerStudentChange}
          color="green"
          description="Среднее за период"
        />
        <KpiCard
          title="Покрытие дисциплин"
          value={`${kpiCards.curriculumCoverage}%`}
          change={kpiCards.curriculumCoverageChange}
          color="purple"
          description="Литература в фонде"
        />
        <KpiCard
          title="Нулевые запросы"
          value={`${kpiCards.zeroResultRate}%`}
          change={kpiCards.zeroResultRateChange}
          color="orange"
          description="Доля без результатов"
        />
        <KpiCard
          title="Cost-per-use"
          value={`${kpiCards.costPerUse} ₽`}
          change={kpiCards.costPerUseChange}
          color="red"
          description="Среднее по ЭБС"
        />
      </div>

      {/* Trends chart + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Тренды за период</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="activeUsers" name="Активные" stroke="#3b82f6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="loans" name="Выдачи" stroke="#10b981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="searches" name="Поиски" stroke="#f59e0b" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">⚡ Требует внимания</h3>
          <div className="space-y-3">
            {alerts.map((alert, i) => {
              const Icon = alertIcons[alert.icon] || AlertTriangle;
              return (
                <div
                  key={i}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${alertColors[alert.type]}`}
                >
                  <Icon className="w-4 h-4 mt-0.5 shrink-0" />
                  <p className="text-xs leading-relaxed">{alert.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Data sources status */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Источники данных</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { name: 'ILS (Koha)', status: 'Активен', lastUpdate: '15.03.2026' },
            { name: 'OPAC логи', status: 'Активен', lastUpdate: '15.03.2026' },
            { name: 'Логи ЭР/ЭБС', status: 'Активен', lastUpdate: '14.03.2026' },
            { name: 'Учебные планы', status: 'Активен', lastUpdate: '01.02.2026' },
          ].map((source) => (
            <div key={source.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0"></span>
              <div>
                <p className="text-xs font-medium text-gray-800">{source.name}</p>
                <p className="text-xs text-gray-500">Обновлён: {source.lastUpdate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
