// src/routes/auth.routes.js
import express from "express";
import { createUser, getBasicInfo, login, logout } from "../controllers/auth.controller.js";
import { verifyToken, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * ===========================
 *  Public Routes
 * ===========================
 */

//  Login route (works for both admin & user)
router.post("/login", login);

/**
 * ===========================
 *  Protected Routes (requires valid token)
 * ===========================
 */

//  Logout (client should remove token, but still requires valid token for security)
router.post("/logout", verifyToken, logout);

/**
 * ===========================
 *  Admin-Only Routes
 * ===========================
 */

//  Admin can create new users
router.post("/admin/create-user", verifyToken, isAdmin, createUser);

//  Example admin dashboard test route
router.get("/admin/dashboard", verifyToken, isAdmin, (req, res) => {
  res.status(200).json({
    message: `Welcome Admin ${req.user.email || req.user.phone}`,
    user: req.user, // include decoded token info
  });
});

// Option 2: Get Warehouse Info for a specific user
router.get("/getByUserId/:userId", verifyToken, getBasicInfo);

export default router;
