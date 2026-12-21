import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line,
} from 'recharts';
import { searchFunnel, zeroResultByMonth, topZeroQueries, databaseUsage } from '../data/mockData';

export default function ElectronicResources() {
  const maxFunnel = searchFunnel[0].count;

  return (
    <div className="space-y-6">
      {/* Search funnel */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Воронка поиска OPAC</h3>
        <div className="space-y-3">
          {searchFunnel.map((stage, i) => {
            const width = (stage.count / maxFunnel) * 100;
            const colors = ['bg-blue-500', 'bg-blue-400', 'bg-green-500', 'bg-green-400', 'bg-emerald-500'];
            return (
              <div key={stage.stage} className="flex items-center gap-4">
                <div className="w-44 text-xs font-medium text-gray-700 text-right shrink-0">
                  {stage.stage}
                </div>
                <div className="flex-1 relative">
                  <div className="w-full bg-gray-100 rounded-full h-8 overflow-hidden">
                    <div
                      className={`h-full ${colors[i]} rounded-full flex items-center justify-end pr-3 transition-all`}
                      style={{ width: `${width}%` }}
                    >
                      <span className="text-xs font-bold text-white">
                        {stage.count.toLocaleString('ru-RU')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="w-14 text-xs text-gray-500 text-right shrink-0">
                  {stage.percentage}%
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-gray-500 italic">
          Конверсия запрос → скачивание: 24.3%. Точки отказа: после получения результатов (30.1%), после клика (31.7%).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Zero results by month */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Доля нулевых запросов по месяцам</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={zeroResultByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" unit="%" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
                <Line
                  type="monotone"
                  dataKey="rate"
                  name="Доля нулевых (%)"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#ef4444' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top zero queries */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Топ запросов без результатов</h3>
          <div className="space-y-2.5">
            {topZeroQueries.map((query, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="flex-1 text-xs text-gray-700 truncate">{query.query}</span>
                <span className="text-xs font-medium text-red-600 shrink-0">{query.count} раз</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Database usage */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Использование по базам данных</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-3 font-medium text-gray-500">База данных</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Сессии</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Загрузки</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Стоимость, ₽</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Cost-per-use, ₽</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Динамика</th>
              </tr>
            </thead>
            <tbody>
              {databaseUsage.map((db, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2.5 px-3 font-medium text-gray-800">{db.name}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{db.sessions.toLocaleString('ru-RU')}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{db.downloads.toLocaleString('ru-RU')}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">
                    {db.cost > 0 ? db.cost.toLocaleString('ru-RU') : '—'}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {db.cpu > 0 ? (
                      <span className={`font-medium ${db.cpu > 200 ? 'text-red-600' : db.cpu > 100 ? 'text-orange-600' : 'text-green-600'}`}>
                        {db.cpu.toFixed(1)}
                      </span>
                    ) : (
                      <span className="text-green-600 font-medium">Бесплатно</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`text-xs font-medium ${db.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {db.change >= 0 ? '+' : ''}{db.change}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sessions chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Сессии и загрузки по базам данных</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={databaseUsage.slice(0, 6)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#9ca3af" angle={-20} textAnchor="end" height={60} />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="sessions" name="Сессии" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="downloads" name="Загрузки" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
