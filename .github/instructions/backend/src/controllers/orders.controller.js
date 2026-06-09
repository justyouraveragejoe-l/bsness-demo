import { prisma } from '../config/db.js';
import { buildMailer } from '../config/mailer.js';
import { env } from '../config/env.js';

export async function createOrder(req, res) {
  const { customerName, phoneNumber, deliveryLocation, notes, paymentMethod, items, subtotal } = req.body;

  if (!customerName || !phoneNumber || !deliveryLocation || !Array.isArray(items) || !items.length) {
    return res.status(400).json({ message: 'Missing order details' });
  }

  const order = await prisma.order.create({
    data: {
      customerName,
      phoneNumber,
      deliveryLocation,
      notes: notes || '',
      paymentMethod: paymentMethod || 'Orange Money',
      totalAmount: Number(subtotal || 0),
      items: {
        create: items.map((item) => ({
          productId: item.id,
          productName: item.name,
          unitPrice: Number(item.price),
          quantity: Number(item.qty),
          selectedSize: item.selectedSize || 'One Size',
          imageUrl: item.image || ''
        }))
      }
    },
    include: { items: true }
  });

  await maybeSendOrderEmail(order);
  res.status(201).json({ order });
}

export async function adminListOrders(req, res) {
  const orders = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: 'desc' }
  });
  res.json({ orders });
}

async function maybeSendOrderEmail(order) {
  const mailer = buildMailer();
  if (!mailer || !env.smtp.ownerEmail) return;

  const lines = order.items.map((item) => `- ${item.productName} x ${item.quantity} (${item.selectedSize}) = SLE ${Number(item.unitPrice * item.quantity).toLocaleString()}`).join('
');

  await mailer.sendMail({
    from: env.smtp.from,
    to: env.smtp.ownerEmail,
    subject: `New B’s_ness order from ${order.customerName}`,
    text: [
      `Customer: ${order.customerName}`,
      `Phone: ${order.phoneNumber}`,
      `Delivery: ${order.deliveryLocation}`,
      `Payment: ${order.paymentMethod}`,
      `Total: SLE ${Number(order.totalAmount).toLocaleString()}`,
      '',
      'Items:',
      lines,
      '',
      `Notes: ${order.notes || '—'}`
    ].join('
')
  });
}
