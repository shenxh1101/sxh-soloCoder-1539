import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrderStore } from '@/store/orderStore';
import StatusBadge from '@/components/StatusBadge';
import type { Order, OrderStatus } from '@/types';
import {
  getClothingConfig,
  STATUS_FLOW,
  STATUS_LABELS,
  getNextStatusLabel,
} from '@/types';
import { formatDate, isOverdue, getOverdueDays } from '@/utils/dateUtils';
import {
  Search,
  ArrowLeft,
  Phone,
  CalendarDays,
  Tag,
  Clock,
  CheckCircle2,
  ArrowRight,
  ScanLine,
  AlertTriangle,
} from 'lucide-react';

export default function Pickup() {
  const navigate = useNavigate();
  const { getOrderById, updateOrderStatus, advanceStatus } = useOrderStore();

  const [searchId, setSearchId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSearch = () => {
    if (!searchId.trim()) return;
    const found = getOrderById(searchId.trim().toUpperCase());
    if (found) {
      setOrder(found);
      setNotFound(false);
    } else {
      setOrder(null);
      setNotFound(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handlePickup = () => {
    if (!order) return;
    updateOrderStatus(order.id, 'completed');
    setShowConfirm(true);
    setOrder({
      ...order,
      status: 'completed',
      actualPickupDate: new Date().toISOString(),
    });
  };

  const handleAdvance = () => {
    if (!order) return;
    advanceStatus(order.id);
    const updated = getOrderById(order.id);
    if (updated) {
      setOrder(updated);
    }
  };

  const handleReset = () => {
    setSearchId('');
    setOrder(null);
    setNotFound(false);
    setShowConfirm(false);
  };

  const config = order ? getClothingConfig(order.clothingType) : null;
  const isOrderOverdue =
    order?.status === 'ready' && isOverdue(order.expectedPickupDate);
  const overdueDays = isOrderOverdue
    ? getOverdueDays(order!.expectedPickupDate)
    : 0;
  const nextLabel = order ? getNextStatusLabel(order.status) : '';

  const currentStepIndex = order
    ? STATUS_FLOW.indexOf(order.status as OrderStatus)
    : -1;

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="mb-4 flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        返回工作台
      </button>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">取衣查询</h2>
        <p className="text-slate-500 mt-1">输入取衣编号查询订单状态</p>
      </div>

      {!order && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="请输入取衣编号"
              className="w-full pl-12 pr-4 py-4 text-lg border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
              autoFocus
            />
          </div>

          <button
            onClick={handleSearch}
            className="w-full mt-4 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-cyan-200 hover:shadow-xl hover:shadow-cyan-300"
          >
            查询订单
          </button>

          <div className="mt-4 flex items-center justify-center gap-2 text-slate-400 text-sm">
            <ScanLine className="w-4 h-4" />
            <span>支持扫描条码快速查询</span>
          </div>

          {notFound && (
            <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-center">
              <div className="text-red-500 text-4xl mb-2">😕</div>
              <p className="text-red-700 font-medium">未找到该订单</p>
              <p className="text-red-500 text-sm mt-1">
                请检查取衣编号是否正确
              </p>
            </div>
          )}
        </div>
      )}

      {order && config && (
        <div className="space-y-4">
          {showConfirm ? (
            <div className="bg-white rounded-2xl shadow-sm border border-green-200 p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">
                取衣完成！
              </h3>
              <p className="text-slate-500 mb-6">感谢您的惠顾，欢迎下次光临</p>
              <div className="bg-green-50 rounded-xl p-4 mb-6">
                <div className="text-sm text-slate-500">应收金额</div>
                <div className="text-3xl font-bold text-green-600">
                  ¥{order.price}
                </div>
              </div>
              <button
                onClick={handleReset}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-xl font-medium transition-colors"
              >
                继续查询
              </button>
            </div>
          ) : (
            <>
              <div
                className={`bg-white rounded-2xl shadow-sm border overflow-hidden ${
                  isOrderOverdue
                    ? 'border-red-200'
                    : 'border-slate-100'
                }`}
              >
                <div
                  className={`px-6 py-4 ${
                    isOrderOverdue
                      ? 'bg-red-50 border-b border-red-100'
                      : 'bg-gradient-to-r from-cyan-50 to-blue-50 border-b border-cyan-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-slate-500">取衣编号</div>
                      <div className="text-2xl font-mono font-bold text-slate-800">
                        {order.id}
                      </div>
                    </div>
                    <StatusBadge status={order.status} size="md" />
                  </div>
                </div>

                {isOrderOverdue && (
                  <div className="px-6 py-3 bg-red-50 flex items-center gap-2 text-red-700 text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>
                      已逾期 {overdueDays} 天，请确认是否需要加收保管费
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                    <div className="text-5xl">{config.icon}</div>
                    <div className="flex-1">
                      <div className="text-xl font-bold text-slate-800">
                        {config.label}
                      </div>
                      <div className="text-2xl font-bold text-cyan-600 mt-1">
                        ¥{order.price}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-500">客户电话</span>
                      <span className="font-mono text-slate-800 ml-auto">
                        {order.customerPhone}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-500">收衣日期</span>
                      <span className="text-slate-800 ml-auto">
                        {formatDate(order.receiveDate)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-500">预计取衣</span>
                      <span
                        className={`ml-auto ${
                          isOrderOverdue
                            ? 'text-red-600 font-bold'
                            : 'text-slate-800'
                        }`}
                      >
                        {formatDate(order.expectedPickupDate)}
                        {isOrderOverdue && ` (逾期${overdueDays}天)`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <h4 className="font-bold text-slate-800 mb-4">清洗进度</h4>
                <div className="relative">
                  <div className="absolute top-3 left-0 right-0 h-1 bg-slate-100 rounded-full">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                      style={{
                        width: `${currentStepIndex >= 0 ? (currentStepIndex / (STATUS_FLOW.length - 1)) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <div className="relative flex justify-between">
                    {STATUS_FLOW.filter(s => s !== 'completed').map((status, index) => {
                      const isActive =
                        currentStepIndex >=
                        STATUS_FLOW.filter(s => s !== 'completed').indexOf(status);
                      const isCurrent =
                        STATUS_FLOW.filter(s => s !== 'completed')[currentStepIndex] === status;
                      return (
                        <div
                          key={status}
                          className="flex flex-col items-center"
                        >
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                              isCurrent
                                ? 'bg-cyan-500 text-white ring-4 ring-cyan-100 scale-110'
                                : isActive
                                ? 'bg-cyan-500 text-white'
                                : 'bg-slate-200 text-slate-400'
                            }`}
                          >
                            {index + 1}
                          </div>
                          <span
                            className={`text-xs mt-2 ${
                              isCurrent
                                ? 'text-cyan-600 font-bold'
                                : isActive
                                ? 'text-slate-600'
                                : 'text-slate-400'
                            }`}
                          >
                            {STATUS_LABELS[status]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {order.status === 'ready' && (
                <button
                  onClick={handlePickup}
                  className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-green-200 hover:shadow-xl hover:shadow-green-300 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  确认取衣 · 收取 ¥{order.price}
                </button>
              )}

              {order.status !== 'ready' && order.status !== 'completed' && (
                <button
                  onClick={handleAdvance}
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-cyan-200 hover:shadow-xl hover:shadow-cyan-300 flex items-center justify-center gap-2"
                >
                  <span>下一步：{nextLabel}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              {order.status === 'completed' && (
                <div className="p-4 bg-green-50 rounded-xl text-center text-green-700">
                  该订单已完成取衣 · {formatDate(order.actualPickupDate || '')}
                </div>
              )}

              <button
                onClick={handleReset}
                className="w-full py-3 text-slate-500 hover:text-slate-700 transition-colors"
              >
                返回查询
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
