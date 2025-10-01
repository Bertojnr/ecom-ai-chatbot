import express from "express";
import { getCart, addToCart, removeFromCart } from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";

const cartRouter = express.Router();

cartRouter.get("/", protect, getCart);
cartRouter.post("/", protect, addToCart);
cartRouter.delete("/:productId", protect, removeFromCart);

export default cartRouter;
