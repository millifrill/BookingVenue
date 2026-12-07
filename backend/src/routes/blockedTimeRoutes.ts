import express from 'express';
import {
  createBlockedTime,
  deleteBlockedTime,
} from '../controllers/blockedTimeController.ts';
import { authenticateToken } from '../middleware/authMiddleware.ts';

const router = express.Router();

router.post('/blocked-time', authenticateToken, createBlockedTime);
router.delete('/blocked-time/:id', authenticateToken, deleteBlockedTime);

export default router;
