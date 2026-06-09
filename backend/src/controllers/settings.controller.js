import { prisma } from '../config/db.js';

export async function updatePaymentSettings(req, res) {
  const { settings } = req.body;
  if (!Array.isArray(settings)) return res.status(400).json({ message: 'settings array is required' });

  for (const item of settings) {
    if (!item.provider) continue;
    await prisma.paymentSetting.upsert({
      where: { provider: item.provider },
      update: {
        merchantRef: item.merchantRef || '',
        code: item.code || '',
        isActive: Boolean(item.isActive)
      },
      create: {
        provider: item.provider,
        merchantRef: item.merchantRef || '',
        code: item.code || '',
        isActive: Boolean(item.isActive)
      }
    });
  }

  const paymentSettings = await prisma.paymentSetting.findMany();
  res.json({ paymentSettings });
}

export async function updateSiteSettings(req, res) {
  const { settings } = req.body;
  if (!settings || typeof settings !== 'object') return res.status(400).json({ message: 'settings object is required' });

  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: String(value) },
      create: { key, value: String(value) }
    });
  }

  const siteSettings = await prisma.siteSetting.findMany();
  res.json({ siteSettings });
}
