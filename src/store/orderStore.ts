import { create } from 'zustand';
import type { Order, OrderStatus, ClothingType, MonthlyStats } from '@/types';
import {
  CLOTHING_TYPES,
  STATUS_LABELS,
  getNextStatus,
  getClothingConfig,
} from '@/types';
import { loadOrders, saveOrders } from '@/utils/storage';
import { generateOrderId } from '@/utils/idGenerator';
import {
  addDays,
  isOverdue,
  isToday,
  isThisMonth,
  getOverdueDays,
} from '@/utils/dateUtils';

interface OrderStore {
  orders: Order[];
  initOrders: () => void;
  addOrder: (data: {
    clothingType: ClothingType;
    customerPhone: string;
    remark?: string;
  }) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  advanceStatus: (id: string) => void;
  getOrderById: (id: string) => Order | undefined;
  getOrdersByStatus: (status: OrderStatus) => Order[];
  getOverdueOrders: () => Order[];
  getTodayReceivedCount: () => number;
  getWashingCount: () => number;
  getReadyCount: () => number;
  getOverdueCount: () => number;
  getMonthlyStats: (year: number, month: number) => MonthlyStats;
  searchOrders: (keyword: string) => Order[];
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: [],

  initOrders: () => {
    let orders = loadOrders();
    if (orders.length === 0) {
      orders = generateMockOrders();
      saveOrders(orders);
    }
    set({ orders });
  },

  addOrder: (data) => {
    const id = generateOrderId();
    const config = getClothingConfig(data.clothingType);
    const receiveDate = new Date().toISOString();
    const expectedPickupDate = addDays(receiveDate, config.days);

    const newOrder: Order = {
      id,
      clothingType: data.clothingType,
      customerPhone: data.customerPhone,
      status: 'received',
      price: config.price,
      receiveDate,
      expectedPickupDate,
      remark: data.remark,
    };

    const orders = [...get().orders, newOrder];
    set({ orders });
    saveOrders(orders);
    return newOrder;
  },

  updateOrderStatus: (id, status) => {
    const orders = get().orders.map((order) => {
      if (order.id === id) {
        const updated = { ...order, status };
        if (status === 'completed') {
          updated.actualPickupDate = new Date().toISOString();
        }
        return updated;
      }
      return order;
    });
    set({ orders });
    saveOrders(orders);
  },

  advanceStatus: (id) => {
    const order = get().orders.find((o) => o.id === id);
    if (!order) return;
    const next = getNextStatus(order.status);
    if (next) {
      get().updateOrderStatus(id, next);
    }
  },

  getOrderById: (id) => {
    return get().orders.find((o) => o.id === id);
  },

  getOrdersByStatus: (status) => {
    return get().orders.filter((o) => o.status === status);
  },

  getOverdueOrders: () => {
    return get().orders.filter(
      (o) => o.status === 'ready' && isOverdue(o.expectedPickupDate)
    );
  },

  getTodayReceivedCount: () => {
    return get().orders.filter((o) => isToday(o.receiveDate)).length;
  },

  getWashingCount: () => {
    return get().orders.filter(
      (o) => o.status === 'washing' || o.status === 'ironing' || o.status === 'checking'
    ).length;
  },

  getReadyCount: () => {
    return get().orders.filter((o) => o.status === 'ready').length;
  },

  getOverdueCount: () => {
    return get().getOverdueOrders().length;
  },

  getMonthlyStats: (year, month) => {
    const monthOrders = get().orders.filter((o) => {
      const date = new Date(o.receiveDate);
      return date.getFullYear() === year && date.getMonth() === month;
    });

    const totalCount = monthOrders.length;
    const totalRevenue = monthOrders.reduce((sum, o) => sum + o.price, 0);

    const byType = CLOTHING_TYPES.map((ct) => {
      const typeOrders = monthOrders.filter((o) => o.clothingType === ct.type);
      return {
        type: ct.type,
        label: ct.label,
        count: typeOrders.length,
        revenue: typeOrders.reduce((sum, o) => sum + o.price, 0),
      };
    });

    return { totalCount, totalRevenue, byType };
  },

  searchOrders: (keyword) => {
    if (!keyword.trim()) return get().orders;
    const lower = keyword.toLowerCase();
    return get().orders.filter(
      (o) =>
        o.id.toLowerCase().includes(lower) ||
        o.customerPhone.includes(keyword)
    );
  },
}));

function generateMockOrders(): Order[] {
  const now = new Date();
  const orders: Order[] = [];

  const mockData = [
    { type: 'suit' as const, phone: '13800138001', daysAgo: 0, status: 'received' as const },
    { type: 'coat' as const, phone: '13900139002', daysAgo: 1, status: 'washing' as const },
    { type: 'downjacket' as const, phone: '13700137003', daysAgo: 2, status: 'ironing' as const },
    { type: 'dress' as const, phone: '13600136004', daysAgo: 2, status: 'checking' as const },
    { type: 'shirt' as const, phone: '13500135005', daysAgo: 3, status: 'ready' as const },
    { type: 'suit' as const, phone: '13400134006', daysAgo: 5, status: 'ready' as const },
    { type: 'shirt' as const, phone: '13300133007', daysAgo: 7, status: 'ready' as const },
    { type: 'coat' as const, phone: '13200132008', daysAgo: 10, status: 'completed' as const },
    { type: 'downjacket' as const, phone: '13100131009', daysAgo: 15, status: 'completed' as const },
    { type: 'dress' as const, phone: '13000130010', daysAgo: 20, status: 'completed' as const },
  ];

  mockData.forEach((item, index) => {
    const receiveDate = new Date(now);
    receiveDate.setDate(receiveDate.getDate() - item.daysAgo);
    const config = getClothingConfig(item.type);
    const expectedPickupDate = new Date(receiveDate);
    expectedPickupDate.setDate(expectedPickupDate.getDate() + config.days);

    const dateStr =
      receiveDate.getFullYear().toString() +
      (receiveDate.getMonth() + 1).toString().padStart(2, '0') +
      receiveDate.getDate().toString().padStart(2, '0');
    const id = dateStr + (index + 1).toString().padStart(4, '0');

    const order: Order = {
      id,
      clothingType: item.type,
      customerPhone: item.phone,
      status: item.status,
      price: config.price,
      receiveDate: receiveDate.toISOString(),
      expectedPickupDate: expectedPickupDate.toISOString(),
    };

    if (item.status === 'completed') {
      const pickupDate = new Date(expectedPickupDate);
      pickupDate.setDate(pickupDate.getDate() + 1);
      order.actualPickupDate = pickupDate.toISOString();
    }

    orders.push(order);
  });

  return orders;
}
