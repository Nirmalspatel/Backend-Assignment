import { z } from 'zod';

export const createOrderSchema = z.object({
  body: z.object({
    orderItems: z.array(
      z.object({
        name: z.string(),
        qty: z.number().int().positive(),
        price: z.number().positive(),
        product: z.string(),
      })
    ).min(1, 'At least one item is required'),
    totalPrice: z.number().nonnegative(),
  }),
});
