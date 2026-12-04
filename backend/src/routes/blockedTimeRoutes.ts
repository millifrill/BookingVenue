import express from 'express';
import { createBlockedTime } from '../controllers/blockedTimeController.ts';
// import { authenticateToken } from '../middleware/authMiddleware.ts';

const router = express.Router();

router.post('/blocked-time', createBlockedTime);

export default router;
