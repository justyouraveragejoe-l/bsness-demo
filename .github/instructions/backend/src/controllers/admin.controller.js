import { prisma } from '../config/db.js';

export async function getDashboard(req, res) {
  const [products, orders, paymentSettings] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.paymentSetting.findMany()
  ]);
  res.json({ products, orders, paymentSettings });
}
