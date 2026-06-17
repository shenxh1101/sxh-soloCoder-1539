import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrderStore } from '@/store/orderStore';
import { CLOTHING_TYPES, type ClothingType, type Order } from '@/types';
import { formatDate, addDays } from '@/utils/dateUtils';
import ReceiptPrint from '@/components/ReceiptPrint';
import {
  Check,
  Phone,
  CalendarDays,
  Tag,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';

export default function Receive() {
  const navigate = useNavigate();
  const { addOrder } = useOrderStore();

  const [clothingType, setClothingType] = useState<ClothingType | null>(null);
  const [customerPhone, setCustomerPhone] = useState('');
  const [remark, setRemark] = useState('');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const selectedConfig = clothingType
    ? CLOTHING_TYPES.find((t) => t.type === clothingType)
    : null;

  const expectedDate = selectedConfig
    ? formatDate(addDays(new Date().toISOString(), selectedConfig.days))
    : '';

  const canSubmit = clothingType && customerPhone.trim().length >= 11;

  const handleSubmit = () => {
    if (!clothingType || !customerPhone.trim()) return;

    const order = addOrder({
      clothingType,
      customerPhone: customerPhone.trim(),
      remark: remark.trim() || undefined,
    });

    setCreatedOrder(order);
  };

  const handleReset = () => {
    setClothingType(null);
    setCustomerPhone('');
    setRemark('');
    setCreatedOrder(null);
  };

  if (createdOrder) {
    return (
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="mb-4 flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回工作台
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            收衣成功
          </div>
          <h2 className="text-2xl font-bold text-slate-800">取衣单已生成</h2>
          <p className="text-slate-500 mt-1">请将取衣单交给客户</p>
        </div>

        <ReceiptPrint order={createdOrder} />

        <div className="mt-6 flex gap-3 justify-center">
          <button
            onClick={handleReset}
            className="px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-colors"
          >
            继续收衣
          </button>
          <button
            onClick={() => navigate('/orders')}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-medium hover:from-cyan-600 hover:to-blue-600 transition-colors shadow-md shadow-cyan-200"
          >
            查看订单列表
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="mb-4 flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        返回工作台
      </button>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">收衣登记</h2>
        <p className="text-slate-500 mt-1">录入衣物信息，生成取衣单</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
            <Tag className="w-4 h-4" />
            选择衣物类型
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {CLOTHING_TYPES.map((type) => (
              <button
                key={type.type}
                onClick={() => setClothingType(type.type)}
                className={`p-4 rounded-xl border-2 transition-all text-center ${
                  clothingType === type.type
                    ? 'border-cyan-500 bg-cyan-50 shadow-md shadow-cyan-100'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="text-3xl mb-2">{type.icon}</div>
                <div className="font-medium text-slate-800">{type.label}</div>
                <div className="text-cyan-600 font-bold mt-1">¥{type.price}</div>
                <div className="text-xs text-slate-400 mt-1">
                  {type.days}天可取
                </div>
                {clothingType === type.type && (
                  <div className="mt-2 flex justify-center">
                    <div className="w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
              <Phone className="w-4 h-4" />
              客户电话
            </label>
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, '').slice(0, 11))}
              placeholder="请输入11位手机号码"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
              <CalendarDays className="w-4 h-4" />
              预计取衣日期
            </label>
            <div className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-600">
              {expectedDate || '请先选择衣物类型'}
            </div>
          </div>
        </div>

        {selectedConfig && (
          <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl border border-cyan-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedConfig.icon}</span>
                <div>
                  <div className="font-bold text-slate-800">
                    {selectedConfig.label}
                  </div>
                  <div className="text-sm text-slate-500">
                    {selectedConfig.days}个工作日后可取
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-500">价格</div>
                <div className="text-2xl font-bold text-cyan-600">
                  ¥{selectedConfig.price}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100">
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
              canSubmit
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg shadow-cyan-200 hover:shadow-xl hover:shadow-cyan-300 transform hover:scale-[1.02] active:scale-[0.98]'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            生成取衣单
          </button>
        </div>
      </div>
    </div>
  );
}
