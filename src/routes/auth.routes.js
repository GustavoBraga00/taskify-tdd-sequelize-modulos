import { Router } from 'express';
import { index } from '../modules/auth/auth.controller.js';

const router = Router();

router.get('/', index);

export default router;
