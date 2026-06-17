import { useState, useMemo } from 'react';
import { useOrderStore } from '@/store/orderStore';
import type { OrderStatus } from '@/types';
import { CLOTHING_TYPES, STATUS_LABELS, STATUS_FLOW } from '@/types';
import {
  TrendingUp,
  CalendarDays,
  Shirt,
  DollarSign,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export default function Statistics() {
  const { orders, getMonthlyStats } = useOrderStore();

  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const stats = useMemo(() => {
    return getMonthlyStats(year, month);
  }, [year, month, getMonthlyStats]);

  const statusStats = useMemo(() => {
    const result: Record<OrderStatus, number> = {
      received: 0,
      washing: 0,
      ironing: 0,
      checking: 0,
      ready: 0,
      completed: 0,
    };
    orders.forEach((o) => {
      result[o.status]++;
    });
    return result;
  }, [orders]);

  const prevMonth = () => {
    if (month === 0) {
      setYear(year - 1);
      setMonth(11);
    } else {
      setMonth(month - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setYear(year + 1);
      setMonth(0);
    } else {
      setMonth(month + 1);
    }
  };

  const monthLabel = `${year}年${month + 1}月`;

  const maxCount = Math.max(...stats.byType.map((t) => t.count), 1);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">统计报表</h2>
        <p className="text-slate-500 text-sm mt-1">查看营业数据统计</p>
      </div>

      <div className="flex items-center justify-between bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <button
          onClick={prevMonth}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div className="flex items-center gap-3">
          <CalendarDays className="w-5 h-5 text-cyan-500" />
          <span className="text-xl font-bold text-slate-800">
            {monthLabel}
          </span>
        </div>
        <button
          onClick={nextMonth}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-slate-600" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-cyan-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur">
              <Shirt className="w-6 h-6" />
            </div>
            <span className="text-cyan-100 font-medium">本月收衣</span>
          </div>
          <div className="text-4xl font-bold">{stats.totalCount}</div>
          <div className="text-cyan-100 text-sm mt-1">件衣物</div>
        </div>

        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-lg shadow-amber-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="text-amber-100 font-medium">本月营收</span>
          </div>
          <div className="text-4xl font-bold">¥{stats.totalRevenue}</div>
          <div className="text-amber-100 text-sm mt-1">元</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-500" />
          分类统计
        </h3>
        <div className="space-y-4">
          {stats.byType.map((type) => {
            const percentage = (type.count / maxCount) * 100;
            const config = CLOTHING_TYPES.find((t) => t.type === type.type);
            return (
              <div key={type.type}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{config?.icon}</span>
                    <span className="font-medium text-slate-700">
                      {type.label}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-800">
                      {type.count} 件
                    </span>
                    <span className="text-slate-400 mx-2">·</span>
                    <span className="text-cyan-600 font-bold">
                      ¥{type.revenue}
                    </span>
                  </div>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 className="font-bold text-slate-800 mb-4">状态分布</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {STATUS_FLOW.map((status) => {
            const count = statusStats[status];
            const isZero = count === 0;
            return (
              <div
                key={status}
                className={`p-4 rounded-xl border ${
                  isZero
                    ? 'bg-slate-50 border-slate-100'
                    : status === 'ready'
                    ? 'bg-green-50 border-green-100'
                    : status === 'completed'
                    ? 'bg-slate-50 border-slate-200'
                    : 'bg-cyan-50 border-cyan-100'
                }`}
              >
                <div
                  className={`text-sm ${
                    isZero ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {STATUS_LABELS[status]}
                </div>
                <div
                  className={`text-2xl font-bold mt-1 ${
                    isZero
                      ? 'text-slate-300'
                      : status === 'ready'
                      ? 'text-green-600'
                      : status === 'completed'
                      ? 'text-slate-500'
                      : 'text-cyan-600'
                  }`}
                >
                  {count}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <h3 className="font-bold text-slate-800 mb-4">营收占比</h3>
        <div className="flex items-center gap-6">
          <div className="relative w-40 h-40">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              {stats.byType.map((type, index) => {
                const percentage = stats.totalRevenue
                  ? (type.revenue / stats.totalRevenue) * 100
                  : 0;
                const colors = [
                  '#06b6d4',
                  '#3b82f6',
                  '#f59e0b',
                  '#8b5cf6',
                  '#10b981',
                ];
                const prev = stats.byType
                  .slice(0, index)
                  .reduce((sum, t) => sum + (t.revenue / stats.totalRevenue) * 100, 0);
                const r = 40;
                const c = 2 * Math.PI * r;
                const offset = (prev / 100) * c;
                const length = (percentage / 100) * c;
                return (
                  <circle
                    key={type.type}
                    cx="50"
                    cy="50"
                    r={r}
                    fill="none"
                    stroke={colors[index % colors.length]}
                    strokeWidth="20"
                    strokeDasharray={`${length} ${c - length}`}
                    strokeDashoffset={-offset}
                  />
                );
              })}
              {stats.totalRevenue === 0 && (
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="20"
                />
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-sm text-slate-500">总营收</div>
              <div className="text-xl font-bold text-slate-800">
                ¥{stats.totalRevenue}
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            {stats.byType.map((type, index) => {
              const colors = [
                'bg-cyan-500',
                'bg-blue-500',
                'bg-amber-500',
                'bg-violet-500',
                'bg-emerald-500',
              ];
              const config = CLOTHING_TYPES.find((t) => t.type === type.type);
              const percentage = stats.totalRevenue
                ? ((type.revenue / stats.totalRevenue) * 100).toFixed(1)
                : '0';
              return (
                <div key={type.type} className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`}
                  />
                  <span className="text-sm text-slate-600">{config?.icon} {type.label}</span>
                  <span className="ml-auto text-sm font-bold text-slate-800">
                    {percentage}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
