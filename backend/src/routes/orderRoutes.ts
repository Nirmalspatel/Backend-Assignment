import express from 'express';
import {
  addOrderItems,
  getMyOrders,
  getOrders,
  updateOrderStatus,
} from '../controllers/orderController';
import { protect, admin } from '../middlewares/authMiddleware';
import { validate } from '../middlewares/validateMiddleware';
import { createOrderSchema } from '../validations/orderValidation';

const router = express.Router();

router.route('/')
  .post(protect, validate(createOrderSchema), addOrderItems)
  .get(protect, admin, getOrders);

router.route('/myorders')
  .get(protect, getMyOrders);

router.route('/:id/status')
  .put(protect, admin, updateOrderStatus);

export default router;
