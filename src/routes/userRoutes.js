import express from "express";
import { registerUser, loginUser, getUserProfile, updateUserProfile, getUsers, deleteUser, updateUser } from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const userRouter = express.Router();

// users
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/profile", protect, getUserProfile);
userRouter.put("/profile", protect, updateUserProfile);

//admin
userRouter.get("/users", protect, admin, getUsers);
userRouter.delete("/users/:id", protect, admin, deleteUser);
userRouter.put("/users/:id", protect, admin, updateUser);

export default userRouter;
