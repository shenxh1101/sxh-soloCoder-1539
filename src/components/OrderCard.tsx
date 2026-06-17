import StatusBadge from './StatusBadge';
import type { Order } from '@/types';
import { getClothingConfig, getNextStatusLabel } from '@/types';
import { formatDate, isOverdue, getOverdueDays } from '@/utils/dateUtils';
import { ArrowRight, Clock } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  onAdvanceStatus?: (id: string) => void;
  showAction?: boolean;
}

export default function OrderCard({
  order,
  onAdvanceStatus,
  showAction = true,
}: OrderCardProps) {
  const config = getClothingConfig(order.clothingType);
  const nextLabel = getNextStatusLabel(order.status);
  const isOrderOverdue = order.status === 'ready' && isOverdue(order.expectedPickupDate);
  const overdueDays = isOrderOverdue ? getOverdueDays(order.expectedPickupDate) : 0;

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border transition-all hover:shadow-md ${
        isOrderOverdue
          ? 'border-red-300 bg-red-50 ring-1 ring-red-200'
          : 'border-slate-200'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-lg font-bold text-slate-800 font-mono">
              {order.id}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xl">{config.icon}</span>
              <span className="text-slate-700 font-medium">{config.label}</span>
            </div>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <div className="space-y-1.5 text-sm text-slate-600 mb-4">
          <div className="flex justify-between">
            <span>客户电话：</span>
            <span className="font-mono text-slate-800">{order.customerPhone}</span>
          </div>
          <div className="flex justify-between">
            <span>收衣日期：</span>
            <span>{formatDate(order.receiveDate)}</span>
          </div>
          <div className="flex justify-between">
            <span>预计取衣：</span>
            <span className={isOrderOverdue ? 'text-red-600 font-medium' : ''}>
              {formatDate(order.expectedPickupDate)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>价格：</span>
            <span className="text-lg font-bold text-cyan-600">
              ¥{order.price}
            </span>
          </div>
        </div>

        {isOrderOverdue && (
          <div className="mb-3 px-3 py-2 bg-red-100 rounded-lg flex items-center gap-2 text-red-700 text-sm animate-pulse">
            <Clock className="w-4 h-4" />
            <span>已逾期 {overdueDays} 天，请及时联系客户</span>
          </div>
        )}

        {showAction && nextLabel && order.status !== 'completed' && (
          <button
            onClick={() => onAdvanceStatus?.(order.id)}
            className="w-full py-2.5 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-lg font-medium transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-md shadow-cyan-200"
          >
            <span>下一步：{nextLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {order.status === 'completed' && (
          <div className="text-center py-2 text-slate-500 text-sm">
            已完成 · {formatDate(order.actualPickupDate || '')}
          </div>
        )}
      </div>
    </div>
  );
}
