import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrderStore } from '@/store/orderStore';
import {
  PlusCircle,
  Search,
  Package,
  Droplets,
  CheckCircle2,
  AlertTriangle,
  Phone,
  CalendarClock,
  TrendingUp,
} from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const {
    orders,
    initOrders,
    getTodayReceivedCount,
    getWashingCount,
    getReadyCount,
    getOverdueCount,
    getOverdueOrders,
    advanceStatus,
  } = useOrderStore();

  useEffect(() => {
    initOrders();
  }, [initOrders]);

  const todayCount = getTodayReceivedCount();
  const washingCount = getWashingCount();
  const readyCount = getReadyCount();
  const overdueCount = getOverdueCount();
  const overdueOrders = getOverdueOrders();

  const stats = [
    {
      label: '今日收衣',
      value: todayCount,
      icon: Package,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      label: '清洗中',
      value: washingCount,
      icon: Droplets,
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-500',
    },
    {
      label: '待取件',
      value: readyCount,
      icon: CheckCircle2,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-500',
    },
    {
      label: '已逾期',
      value: overdueCount,
      icon: AlertTriangle,
      color: 'from-red-500 to-rose-500',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">工作台</h2>
          <p className="text-slate-500 text-sm mt-1">欢迎使用洁衣坊干洗管理系统</p>
        </div>
        <div className="text-sm text-slate-500">
          当前订单总数：<span className="font-bold text-slate-700">{orders.length}</span> 件
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-500 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-slate-800 mt-2">
                  {stat.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>
            <div className="mt-4 h-1 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${stat.color} rounded-full`}
                style={{ width: `${Math.min(stat.value * 10, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/receive')}
          className="group p-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl text-white text-left shadow-lg shadow-cyan-200 hover:shadow-xl hover:shadow-cyan-300 transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 bg-white/20 rounded-xl backdrop-blur">
              <PlusCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold">收衣登记</h3>
              <p className="text-cyan-100 text-sm mt-1">
                录入新订单，生成取衣单
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-cyan-100 group-hover:text-white transition-colors">
            <span>立即登记</span>
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </button>

        <button
          onClick={() => navigate('/pickup')}
          className="group p-6 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl text-white text-left shadow-lg shadow-amber-200 hover:shadow-xl hover:shadow-amber-300 transition-all hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-4">
            <div className="p-4 bg-white/20 rounded-xl backdrop-blur">
              <Search className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold">取衣查询</h3>
              <p className="text-amber-100 text-sm mt-1">
                输入编号，查询订单状态
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-amber-100 group-hover:text-white transition-colors">
            <span>立即查询</span>
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </button>
      </div>

      {overdueOrders.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-red-200 overflow-hidden">
          <div className="px-5 py-4 bg-red-50 border-b border-red-100 flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="font-bold text-red-800">逾期提醒</h3>
              <p className="text-sm text-red-600">
                以下订单已超过约定取衣日期，请及时联系客户
              </p>
            </div>
          </div>
          <div className="p-4">
            <div className="grid gap-3">
              {overdueOrders.slice(0, 5).map((order) => {
                const config = {
                  suit: { label: '西装', icon: '👔' },
                  coat: { label: '大衣', icon: '🧥' },
                  downjacket: { label: '羽绒服', icon: '🧥' },
                  dress: { label: '裙装', icon: '👗' },
                  shirt: { label: '衬衫', icon: '👕' },
                }[order.clothingType];

                const overdueDays = Math.ceil(
                  (new Date().getTime() -
                    new Date(order.expectedPickupDate).getTime()) /
                    (1000 * 60 * 60 * 24)
                );

                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100 hover:bg-red-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{config?.icon}</span>
                      <div>
                        <div className="font-mono font-bold text-slate-800">
                          {order.id}
                        </div>
                        <div className="text-sm text-slate-500">
                          {config?.label}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-red-600 font-bold">
                          逾期 {overdueDays} 天
                        </div>
                        <div className="text-sm text-slate-500 flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {order.customerPhone}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          advanceStatus(order.id);
                        }}
                        className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition-colors"
                      >
                        已取走
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {overdueOrders.length > 5 && (
              <button
                onClick={() => navigate('/orders?status=ready')}
                className="w-full mt-3 py-2 text-center text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
              >
                查看全部 {overdueOrders.length} 条逾期记录 →
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-violet-50 rounded-lg">
              <CalendarClock className="w-5 h-5 text-violet-500" />
            </div>
            <h3 className="font-bold text-slate-800">快捷操作</h3>
          </div>
          <div className="space-y-2">
            <button
              onClick={() => navigate('/orders')}
              className="w-full py-2.5 px-3 text-left text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-2"
            >
              <ListOrdered className="w-4 h-4" />
              查看全部订单
            </button>
            <button
              onClick={() => navigate('/statistics')}
              className="w-full py-2.5 px-3 text-left text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              查看统计报表
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ListOrdered(props: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <line x1="10" y1="6" x2="21" y2="6"></line>
      <line x1="10" y1="12" x2="21" y2="12"></line>
      <line x1="10" y1="18" x2="21" y2="18"></line>
      <path d="M4 6h1v4"></path>
      <path d="M4 10h2"></path>
      <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"></path>
    </svg>
  );
}
