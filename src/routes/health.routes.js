import { Router } from 'express';
import { index } from '../modules/health/health.controller.js';

const router = Router();

router.get('/', index);

export default router;
