import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { disciplineMatrix, gapIndexByFaculty, topUnmetDemand } from '../data/mockData';

export default function FundCurriculum() {
  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs font-medium text-gray-500 uppercase">Среднее покрытие</p>
          <p className="text-2xl font-bold text-blue-700 mt-1">86.3%</p>
          <p className="text-xs text-gray-500 mt-1">Дисциплины с литературой в фонде</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs font-medium text-gray-500 uppercase">Среднее использование</p>
          <p className="text-2xl font-bold text-green-700 mt-1">64.7%</p>
          <p className="text-xs text-gray-500 mt-1">Заявленная литература реально выдавалась</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs font-medium text-gray-500 uppercase">Средний индекс разрыва</p>
          <p className="text-2xl font-bold text-orange-700 mt-1">19.3%</p>
          <p className="text-xs text-gray-500 mt-1">Доля неудовлетворённого спроса</p>
        </div>
      </div>

      {/* Matrix */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Матрица «Дисциплина × Использование ресурса»</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-3 font-medium text-gray-500">Дисциплина</th>
                <th className="text-left py-2 px-3 font-medium text-gray-500">Кафедра</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Заявлено</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">В фонде</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Используется</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Покрытие</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Использование</th>
              </tr>
            </thead>
            <tbody>
              {disciplineMatrix.map((row, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2.5 px-3 font-medium text-gray-800">{row.discipline}</td>
                  <td className="py-2.5 px-3 text-gray-600">{row.dept}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{row.declared}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{row.inFund}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{row.used}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      row.coverage >= 90 ? 'bg-green-100 text-green-700' :
                      row.coverage >= 75 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {row.coverage}%
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      row.usage >= 70 ? 'bg-green-100 text-green-700' :
                      row.usage >= 50 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {row.usage}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Gap index chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Индекс разрыва по факультетам</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={gapIndexByFaculty} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9ca3af" unit="%" />
              <YAxis dataKey="faculty" type="category" tick={{ fontSize: 11 }} stroke="#9ca3af" width={110} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="gapIndex" name="Индекс разрыва (%)" fill="#f97316" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top unmet demand */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">🔴 Топ-10 дисциплин с неудовлетворённым спросом</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-3 font-medium text-gray-500">#</th>
                <th className="text-left py-2 px-3 font-medium text-gray-500">Дисциплина</th>
                <th className="text-left py-2 px-3 font-medium text-gray-500">Факультет</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Студентов</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Заявлено</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Доступно</th>
                <th className="text-center py-2 px-3 font-medium text-gray-500">Разрыв</th>
              </tr>
            </thead>
            <tbody>
              {topUnmetDemand.map((row, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2.5 px-3 text-gray-400 font-medium">{i + 1}</td>
                  <td className="py-2.5 px-3 font-medium text-gray-800">{row.discipline}</td>
                  <td className="py-2.5 px-3 text-gray-600">{row.faculty}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{row.students}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{row.declared}</td>
                  <td className="py-2.5 px-3 text-center text-gray-700">{row.available}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-red-100 text-red-700">
                      -{row.gap}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
