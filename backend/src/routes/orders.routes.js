import { Router } from 'express';
import { createOrder, adminListOrders } from '../controllers/orders.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.post('/', createOrder);
router.get('/', requireAuth, adminListOrders);
export default router;
