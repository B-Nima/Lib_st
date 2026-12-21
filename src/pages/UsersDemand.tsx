import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area,
} from 'recharts';
import { facultyData, educationLevelData, heatmapData, invisibleGroups } from '../data/mockData';

const months = ['Сен', 'Окт', 'Ноя', 'Дек', 'Янв', 'Фев', 'Мар'];

function getHeatColor(value: number): string {
  if (value >= 90) return 'bg-green-600 text-white';
  if (value >= 80) return 'bg-green-400 text-white';
  if (value >= 70) return 'bg-yellow-400 text-gray-900';
  if (value >= 60) return 'bg-orange-400 text-gray-900';
  return 'bg-red-400 text-white';
}

export default function UsersDemand() {
  return (
    <div className="space-y-6">
      {/* Faculty segmentation */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Сегментация по факультетам</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={facultyData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis dataKey="faculty" type="category" tick={{ fontSize: 11 }} stroke="#9ca3af" width={120} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="active" name="Активные" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              <Bar dataKey="students" name="Всего студентов" fill="#e5e7eb" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Education level */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">По уровню образования</h3>
          <div className="space-y-3">
            {educationLevelData.map((level) => (
              <div key={level.level} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-gray-700">{level.level}</span>
                  <span className="text-gray-500">
                    {level.active.toLocaleString('ru-RU')} / {level.count.toLocaleString('ru-RU')} ({level.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className="bg-blue-500 h-2.5 rounded-full transition-all"
                    style={{ width: `${level.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active users trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Динамика активных пользователей</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { month: 'Сен', users: 7200 },
                { month: 'Окт', users: 8100 },
                { month: 'Ноя', users: 8500 },
                { month: 'Дек', users: 7800 },
                { month: 'Янв', users: 6900 },
                { month: 'Фев', users: 8300 },
                { month: 'Мар', users: 8742 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
                <Area type="monotone" dataKey="users" name="Активные" stroke="#3b82f6" fill="#dbeafe" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Тепловая карта «Факультет × Месяц» (% активности)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className="text-left py-2 px-3 font-medium text-gray-500">Факультет</th>
                {months.map((m) => (
                  <th key={m} className="text-center py-2 px-2 font-medium text-gray-500">{m}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapData.map((row) => (
                <tr key={row.faculty} className="border-t border-gray-50">
                  <td className="py-2 px-3 font-medium text-gray-700 whitespace-nowrap">{row.faculty}</td>
                  {months.map((m) => {
                    const key = m.toLowerCase() as keyof typeof row;
                    const val = row[key] as number;
                    return (
                      <td key={m} className="py-1.5 px-1.5 text-center">
                        <span className={`inline-block w-10 h-7 rounded flex items-center justify-center font-medium ${getHeatColor(val)}`}>
                          {val}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invisible groups */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">🔍 «Невидимые» группы (нулевая активность)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-3 font-medium text-gray-500">Группа</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Кол-во</th>
                <th className="text-left py-2 px-3 font-medium text-gray-500">Последняя активность</th>
              </tr>
            </thead>
            <tbody>
              {invisibleGroups.map((group, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2.5 px-3 text-gray-700">{group.group}</td>
                  <td className="py-2.5 px-3 text-center font-medium text-red-600">{group.count}</td>
                  <td className="py-2.5 px-3 text-gray-500">{group.lastActivity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
