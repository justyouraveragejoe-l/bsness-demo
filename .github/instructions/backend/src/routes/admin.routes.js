import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { adminListProducts, createProduct, updateProduct, deleteProduct } from '../controllers/products.controller.js';
import { getDashboard } from '../controllers/admin.controller.js';
import { updatePaymentSettings, updateSiteSettings } from '../controllers/settings.controller.js';

const router = Router();
router.use(requireAuth);

router.get('/dashboard', getDashboard);
router.get('/products', adminListProducts);
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);
router.put('/payment-settings', updatePaymentSettings);
router.put('/site-settings', updateSiteSettings);

export default router;
