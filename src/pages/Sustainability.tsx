import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { costPerUseTrend, unusedResources, sdgMatrix, governanceData } from '../data/mockData';
import { Shield, Database, AlertCircle, CheckCircle } from 'lucide-react';

export default function Sustainability() {
  return (
    <div className="space-y-6">
      {/* Cost-per-use trend */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-1">Cost-per-use в динамике (₽ за использование)</h3>
        <p className="text-xs text-gray-500 mb-4">Стоимость подписки / число использований за период</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={costPerUseTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" unit=" ₽" />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="yurt" name="Юрайт" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="lan" name="Лань" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="znanium" name="Znanium" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="ipr" name="IPR Books" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Unused resources */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">⚠️ Неиспользуемые ресурсы</h3>
          <div className="space-y-3">
            {unusedResources.map((resource, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                <div>
                  <p className="text-sm font-medium text-gray-800">{resource.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Последнее использование: {resource.lastUsed}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-600">{resource.cost.toLocaleString('ru-RU')} ₽</p>
                  <p className="text-xs text-gray-500">{resource.sessions} сессий</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <p className="text-xs text-yellow-800 font-medium">
              💡 Суммарные затраты на неиспользуемые ресурсы: {unusedResources.reduce((s, r) => s + r.cost, 0).toLocaleString('ru-RU')} ₽/год
            </p>
            <p className="text-xs text-yellow-700 mt-1">
              Рекомендация: рассмотреть отказ от подписок с cost-per-use &gt; 200 ₽
            </p>
          </div>
        </div>

        {/* SDG Matrix */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">🌍 Матрица «ЦУР → Метрика → Решение»</h3>
          <div className="space-y-3">
            {sdgMatrix.map((row, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-sm font-bold text-gray-800">{row.sdg}</p>
                <div className="mt-2 space-y-1">
                  <p className="text-xs text-gray-600">
                    <span className="font-medium">Метрики:</span> {row.metrics.join(', ')}
                  </p>
                  <p className="text-xs text-blue-700 font-medium">
                    → {row.decision}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Governance */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-600" />
          Блок этики и governance
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Data sources */}
          <div>
            <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Database className="w-3.5 h-3.5" />
              Источники данных
            </h4>
            <div className="space-y-2">
              {governanceData.dataSources.map((source, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-800">{source.name}</p>
                    <p className="text-xs text-gray-500">
                      {source.frequency} · Последнее обновление: {source.lastUpdate}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Limitations */}
          <div>
            <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5" />
              Ограничения данных
            </h4>
            <div className="space-y-2">
              {governanceData.limitations.map((limitation, i) => (
                <div key={i} className="flex items-start gap-2 p-2.5 bg-yellow-50 rounded-lg border border-yellow-100">
                  <span className="text-yellow-500 text-xs mt-0.5">⚠</span>
                  <p className="text-xs text-gray-700">{limitation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ethics notice */}
        <div className="mt-5 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs font-semibold text-blue-800 mb-1">Этическая рамка</p>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• Данные агрегированы и псевдонимизированы — детализация до конкретного пользователя невозможна</li>
            <li>• Метрики отражают системные тренды, не индивидуальные характеристики</li>
            <li>• Интерпретация требует учёта контекста: сезонность, учебный календарь, внешние факторы</li>
            <li>• Риск алгоритмической предвзятости: «невидимые группы» могут быть таковыми из-за барьеров доступа, а не отсутствия интереса</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
