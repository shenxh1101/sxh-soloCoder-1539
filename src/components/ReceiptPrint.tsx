import type { Order } from '@/types';
import { getClothingConfig } from '@/types';
import { formatDate } from '@/utils/dateUtils';

interface ReceiptPrintProps {
  order: Order;
  shopName?: string;
  shopPhone?: string;
  shopAddress?: string;
}

export default function ReceiptPrint({
  order,
  shopName = '洁衣坊干洗店',
  shopPhone = '400-888-8888',
  shopAddress = '幸福路88号',
}: ReceiptPrintProps) {
  const config = getClothingConfig(order.clothingType);

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-sm mx-auto print:shadow-none print:p-4">
        <div className="text-center border-b-2 border-dashed border-slate-300 pb-4 mb-4">
          <h2 className="text-xl font-bold text-slate-800">{shopName}</h2>
          <p className="text-xs text-slate-500 mt-1">取 衣 单</p>
        </div>

        <div className="text-center mb-4">
          <div className="text-xs text-slate-500 mb-1">取衣编号</div>
          <div className="text-2xl font-mono font-bold text-cyan-600 tracking-wider">
            {order.id}
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 mb-4">
          <div className="flex justify-center items-center gap-3 mb-3">
            <span className="text-4xl">{config.icon}</span>
            <div>
              <div className="text-lg font-bold text-slate-800">
                {config.label}
              </div>
              <div className="text-2xl font-bold text-cyan-600">
                ¥{order.price}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2 text-sm text-slate-600 mb-4">
          <div className="flex justify-between">
            <span className="text-slate-400">客户电话</span>
            <span className="font-mono">{order.customerPhone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">收衣日期</span>
            <span>{formatDate(order.receiveDate)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">预计取衣</span>
            <span className="font-medium text-slate-800">
              {formatDate(order.expectedPickupDate)}
            </span>
          </div>
        </div>

        <div className="flex justify-center mb-4">
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <div className="flex gap-0.5">
              {order.id.split('').map((char, i) => (
                <div
                  key={i}
                  className={`w-0.5 bg-slate-900 ${
                    i % 3 === 0 ? 'h-12' : i % 2 === 0 ? 'h-10' : 'h-8'
                  }`}
                />
              ))}
            </div>
            <div className="text-xs font-mono text-center mt-1 tracking-widest">
              {order.id}
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-slate-400 border-t border-dashed border-slate-300 pt-3">
          <p>电话：{shopPhone}</p>
          <p>地址：{shopAddress}</p>
          <p className="mt-2 text-slate-300">请凭此单取衣，遗失请及时补办</p>
        </div>
      </div>

      <div className="mt-6 text-center print:hidden">
        <button
          onClick={handlePrint}
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-xl font-medium transition-all shadow-lg shadow-cyan-200 hover:shadow-xl hover:shadow-cyan-300"
        >
          🖨️ 打印取衣单
        </button>
      </div>
    </>
  );
}
