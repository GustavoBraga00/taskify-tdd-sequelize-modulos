import { Router } from 'express';
import { index } from '../modules/comment/comment.controller.js';

const router = Router();

router.get('/', index);

export default router;
