import { prisma } from '../config/db.js';

export async function getSiteSettings(req, res) {
  const settings = await prisma.siteSetting.findMany();
  const payment = await prisma.paymentSetting.findMany();
  res.json({
    settings: Object.fromEntries(settings.map((s) => [s.key, s.value])),
    paymentSettings: payment
  });
}
