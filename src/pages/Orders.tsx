import { useState, useMemo } from 'react';
import { useOrderStore } from '@/store/orderStore';
import OrderCard from '@/components/OrderCard';
import StatusBadge from '@/components/StatusBadge';
import type { OrderStatus } from '@/types';
import { STATUS_FLOW, STATUS_LABELS } from '@/types';
import { Search, Filter } from 'lucide-react';

const TABS: (OrderStatus | 'all')[] = ['all', ...STATUS_FLOW.filter(s => s !== 'completed')];

const TAB_LABELS: Record<OrderStatus | 'all', string> = {
  all: '全部',
  ...STATUS_LABELS,
};

export default function Orders() {
  const { orders, advanceStatus, searchOrders } = useOrderStore();

  const [activeTab, setActiveTab] = useState<OrderStatus | 'all'>('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [showCompleted, setShowCompleted] = useState(false);

  const filteredOrders = useMemo(() => {
    let result = searchKeyword ? searchOrders(searchKeyword) : orders;

    if (activeTab !== 'all') {
      result = result.filter((o) => o.status === activeTab);
    } else if (!showCompleted) {
      result = result.filter((o) => o.status !== 'completed');
    }

    return result.sort(
      (a, b) => new Date(b.receiveDate).getTime() - new Date(a.receiveDate).getTime()
    );
  }, [orders, activeTab, searchKeyword, showCompleted, searchOrders]);

  const handleAdvance = (id: string) => {
    advanceStatus(id);
  };

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: 0 };
    STATUS_FLOW.forEach((s) => {
      result[s] = 0;
    });
    orders.forEach((o) => {
      result.all++;
      result[o.status]++;
    });
    return result;
  }, [orders]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">衣物列表</h2>
          <p className="text-slate-500 text-sm mt-1">
            共 {filteredOrders.length} 件衣物
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            placeholder="搜索订单号或手机号"
            className="pl-10 pr-4 py-2.5 w-full sm:w-64 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-white"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-1.5 flex flex-wrap gap-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              activeTab === tab
                ? 'bg-cyan-500 text-white shadow-md shadow-cyan-200'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {TAB_LABELS[tab]}
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === tab
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {counts[tab] || 0}
            </span>
          </button>
        ))}

        {activeTab === 'all' && (
          <label className="flex items-center gap-2 px-4 py-2 ml-auto text-sm text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={showCompleted}
              onChange={(e) => setShowCompleted(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-cyan-500 focus:ring-cyan-500"
            />
            显示已完成
          </label>
        )}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
          <div className="text-6xl mb-4">🧺</div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">暂无订单</h3>
          <p className="text-slate-500 text-sm">
            {searchKeyword
              ? '没有找到匹配的订单，请尝试其他关键词'
              : '当前没有衣物订单'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onAdvanceStatus={handleAdvance}
            />
          ))}
        </div>
      )}
    </div>
  );
}
