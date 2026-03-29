import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController';
import { protect, admin } from '../middlewares/authMiddleware';
import { validate } from '../middlewares/validateMiddleware';
import { createProductSchema, updateProductSchema } from '../validations/productValidation';

const router = express.Router();

router.route('/')
  .get(protect, getProducts)
  .post(protect, admin, validate(createProductSchema), createProduct);

router.route('/:id')
  .get(protect, getProductById)
  .put(protect, admin, validate(updateProductSchema), updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;
