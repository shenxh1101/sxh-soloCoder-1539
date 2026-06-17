export type OrderStatus =
  | 'received'
  | 'washing'
  | 'ironing'
  | 'checking'
  | 'ready'
  | 'completed';

export type ClothingType = 'suit' | 'coat' | 'downjacket' | 'dress' | 'shirt';

export interface Order {
  id: string;
  clothingType: ClothingType;
  customerPhone: string;
  status: OrderStatus;
  price: number;
  receiveDate: string;
  expectedPickupDate: string;
  actualPickupDate?: string;
  remark?: string;
}

export interface ClothingTypeConfig {
  type: ClothingType;
  label: string;
  price: number;
  days: number;
  icon: string;
}

export interface MonthlyStats {
  totalCount: number;
  totalRevenue: number;
  byType: {
    type: ClothingType;
    label: string;
    count: number;
    revenue: number;
  }[];
}

export const STATUS_FLOW: OrderStatus[] = [
  'received',
  'washing',
  'ironing',
  'checking',
  'ready',
  'completed',
];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  received: '已收衣',
  washing: '洗涤中',
  ironing: '熨烫中',
  checking: '质检中',
  ready: '待取',
  completed: '已完成',
};

export const STATUS_COLORS: Record<OrderStatus, string> = {
  received: 'bg-blue-100 text-blue-700 border-blue-200',
  washing: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  ironing: 'bg-amber-100 text-amber-700 border-amber-200',
  checking: 'bg-purple-100 text-purple-700 border-purple-200',
  ready: 'bg-green-100 text-green-700 border-green-200',
  completed: 'bg-gray-100 text-gray-600 border-gray-200',
};

export const CLOTHING_TYPES: ClothingTypeConfig[] = [
  { type: 'suit', label: '西装', price: 35, days: 2, icon: '👔' },
  { type: 'coat', label: '大衣', price: 50, days: 3, icon: '🧥' },
  { type: 'downjacket', label: '羽绒服', price: 60, days: 3, icon: '🧥' },
  { type: 'dress', label: '裙装', price: 25, days: 2, icon: '👗' },
  { type: 'shirt', label: '衬衫', price: 15, days: 1, icon: '👕' },
];

export function getClothingConfig(type: ClothingType): ClothingTypeConfig {
  return CLOTHING_TYPES.find((t) => t.type === type) || CLOTHING_TYPES[0];
}

export function getNextStatus(status: OrderStatus): OrderStatus | null {
  const index = STATUS_FLOW.indexOf(status);
  if (index < STATUS_FLOW.length - 1) {
    return STATUS_FLOW[index + 1];
  }
  return null;
}

export function getNextStatusLabel(status: OrderStatus): string {
  const next = getNextStatus(status);
  if (!next) return '';
  return STATUS_LABELS[next];
}
