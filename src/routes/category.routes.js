import { Router } from 'express';
import { index } from '../modules/category/category.controller.js';

const router = Router();

router.get('/', index);

export default router;
