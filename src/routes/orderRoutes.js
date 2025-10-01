import express from "express";
import {
  addOrderItems,
  getOrderById,
  getMyOrders,
  getOrders,
  updateOrderToPaid,
  updateOrderToDelivered,
  checkoutFromCart
} from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const orderRouter = express.Router();

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
orderRouter.post("/", protect, addOrderItems);

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
orderRouter.get("/myorders", protect, getMyOrders);

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
orderRouter.get("/:id", protect, getOrderById);

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
orderRouter.put("/:id/pay", protect, updateOrderToPaid);

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Admin
orderRouter.put("/:id/deliver", protect, admin, updateOrderToDelivered);

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Admin
orderRouter.get("/", protect, admin, getOrders);
orderRouter.post("/checkout", protect, checkoutFromCart);

export default orderRouter;
