import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js';
import { env } from '../config/env.js';

export async function login(req, res) {
  const { email, password } = req.body;
  const admin = await prisma.admin.findUnique({ where: { email } });
  if (!admin) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, admin.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ sub: admin.id, email: admin.email, role: admin.role }, env.jwtSecret, { expiresIn: '7d' });
  res.json({ token, admin: { id: admin.id, email: admin.email, role: admin.role } });
}

export async function me(req, res) {
  const admin = await prisma.admin.findUnique({ where: { email: req.user.email } });
  res.json({ admin: admin ? { id: admin.id, email: admin.email, role: admin.role } : null });
}
