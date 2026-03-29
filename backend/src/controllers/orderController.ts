import { Request, Response } from 'express';
import Order from '../models/Order';
import Product from '../models/Product';
import { AuthRequest } from '../middlewares/authMiddleware';

// @desc    Create new order
// @route   POST /api/v1/orders
// @access  Private
export const addOrderItems = async (req: AuthRequest, res: Response) => {
  const { orderItems, totalPrice } = req.body;

  if (orderItems && orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  } else {
    // Check stock before creating order (optional but good)
    for (const item of orderItems) {
        const product = await Product.findById(item.product);
        if (!product || product.stock < item.qty) {
            return res.status(400).json({ message: `Insufficient stock for ${item.name}` });
        }
    }

    const order = new Order({
      orderItems,
      user: req.user._id,
      totalPrice,
    });

    const createdOrder = await order.save();

    // Reduce stock
    for (const item of orderItems) {
        await Product.findByIdAndUpdate(item.product, {
            $inc: { stock: -item.qty }
        });
    }

    res.status(201).json(createdOrder);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/v1/orders/myorders
// @access  Private
// @desc    Get logged in user orders
// @route   GET /api/v1/orders/myorders
// @access  Private
export const getMyOrders = async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
  res.json(orders);
};

// @desc    Get all orders
// @route   GET /api/v1/orders
// @access  Private/Admin
export const getOrders = async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({}).populate('user', 'id name email').sort('-createdAt');
  res.json(orders);
};

// @desc    Update order status
// @route   PUT /api/v1/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    const { status } = req.body;
    
    // If canceling, replenish stock
    if (status === 'Canceled' && order.status !== 'Canceled') {
      for (const item of order.orderItems) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.qty }
        });
      }
    }

    order.status = status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};
