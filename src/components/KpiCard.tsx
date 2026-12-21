import { TrendingUp, TrendingDown } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  change?: number;
  description?: string;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
}

const colorMap = {
  blue: 'bg-blue-50 border-blue-100',
  green: 'bg-green-50 border-green-100',
  orange: 'bg-orange-50 border-orange-100',
  red: 'bg-red-50 border-red-100',
  purple: 'bg-purple-50 border-purple-100',
};

const textColorMap = {
  blue: 'text-blue-700',
  green: 'text-green-700',
  orange: 'text-orange-700',
  red: 'text-red-700',
  purple: 'text-purple-700',
};

export default function KpiCard({ title, value, unit, change, description, color = 'blue' }: KpiCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className={`rounded-xl border p-4 ${colorMap[color]} transition-shadow hover:shadow-md`}>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{title}</p>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className={`text-2xl font-bold ${textColorMap[color]}`}>
          {typeof value === 'number' ? value.toLocaleString('ru-RU') : value}
        </span>
        {unit && <span className="text-sm text-gray-500">{unit}</span>}
      </div>
      {change !== undefined && (
        <div className={`mt-2 flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          <span>{isPositive ? '+' : ''}{change}% к пред. периоду</span>
        </div>
      )}
      {description && <p className="mt-1.5 text-xs text-gray-500">{description}</p>}
    </div>
  );
}
