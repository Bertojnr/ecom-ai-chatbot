import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const productRouter = express.Router();

// Public
productRouter.get("/", getProducts); // GET all products
productRouter.get("/:id", getProductById); // GET single product

// Admin only
productRouter.post("/", protect, admin, createProduct); // CREATE
productRouter.put("/:id", protect, admin, updateProduct); // UPDATE
productRouter.delete("/:id", protect, admin, deleteProduct); // DELETE

export default productRouter;

