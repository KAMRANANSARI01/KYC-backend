import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { getAllUserKycStatus } from "../controllers/adminDashboard.controller.js";

const router = express.Router();

/**
 * @route   GET /api/admin/dashboard
 * @desc    Fetch all users with KYC completion status
 * @access  Private (Admin)
 */
router.get("/all-users", verifyToken, getAllUserKycStatus);

export default router;
