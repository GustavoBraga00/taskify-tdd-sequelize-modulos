import { Router } from 'express';
import { index } from '../modules/favorite/favorite.controller.js';

const router = Router();

router.get('/', index);

export default router;
