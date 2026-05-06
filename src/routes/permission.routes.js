import { Router } from 'express';
import { index } from '../modules/permission/permission.controller.js';

const router = Router();

router.get('/', index);

export default router;
