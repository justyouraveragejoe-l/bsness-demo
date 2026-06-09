import { Router } from 'express';
import { getSiteSettings } from '../controllers/site.controller.js';

const router = Router();
router.get('/settings', getSiteSettings);
export default router;
