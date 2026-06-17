import { loadOrders } from './storage';

export function generateOrderId(): string {
  const today = new Date();
  const dateStr =
    today.getFullYear().toString() +
    (today.getMonth() + 1).toString().padStart(2, '0') +
    today.getDate().toString().padStart(2, '0');

  const orders = loadOrders();
  const todayOrders = orders.filter((o) => o.id.startsWith(dateStr));
  const nextNum = todayOrders.length + 1;

  return dateStr + nextNum.toString().padStart(4, '0');
}
