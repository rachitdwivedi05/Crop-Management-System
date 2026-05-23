import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Wallet from '../models/Wallet.js';
import Notification from '../models/Notification.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const placeOrder = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.body.productId);
  if (!product || product.status !== 'active') {
    res.status(404);
    throw new Error('Product is not available');
  }
  if (product.farmerId.equals(req.user._id)) {
    res.status(400);
    throw new Error('You cannot buy your own listing');
  }
  if (req.body.quantity > product.quantity) {
    res.status(400);
    throw new Error('Requested quantity exceeds available stock');
  }

  const totalAmount = req.body.quantity * product.pricePerUnit;
  const order = await Order.create({
    buyerId: req.user._id,
    farmerId: product.farmerId,
    productId: product._id,
    quantity: req.body.quantity,
    unit: product.unit,
    pricePerUnit: product.pricePerUnit,
    totalAmount,
    deliveryAddress: req.body.deliveryAddress,
  });

  await Notification.create({
    userId: product.farmerId,
    title: 'New order received',
    body: `${req.user.name} placed an order for ${product.title}`,
    type: 'order',
  });

  sendResponse(res, 201, 'Order placed successfully', order);
});

export const getOrders = asyncHandler(async (req, res) => {
  const query = req.user.role === 'farmer' ? { farmerId: req.user._id } : req.user.role === 'buyer' ? { buyerId: req.user._id } : {};
  const orders = await Order.find(query)
    .populate('productId', 'title cropName images')
    .populate('buyerId', 'name phone')
    .populate('farmerId', 'name phone')
    .sort({ createdAt: -1 });
  sendResponse(res, 200, 'Orders fetched successfully', orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  const isOwnerFarmer = order.farmerId.equals(req.user._id);
  if (req.user.role !== 'admin' && !isOwnerFarmer) {
    res.status(403);
    throw new Error('Only farmer or admin can update this order');
  }

  order.status = req.body.status || order.status;
  await order.save();

  if (order.status === 'delivered') {
    const wallet = await Wallet.findOneAndUpdate(
      { userId: order.farmerId },
      { $inc: { balance: order.totalAmount, lifetimeEarnings: order.totalAmount } },
      { upsert: true, new: true },
    );
    await Notification.create({ userId: order.farmerId, title: 'Payment credited', body: `Rs. ${order.totalAmount} credited to wallet`, type: 'order' });
    await wallet.save();
  }

  sendResponse(res, 200, 'Order updated successfully', order);
});
