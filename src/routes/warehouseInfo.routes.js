import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { saveWarehouseInfo, getWarehouseInfo } from "../controllers/warehouseInfo.controller.js";

const router = express.Router();

// =============================
//  Create or Update Warehouse Info (Admin or User)
// =============================
router.post("/save", verifyToken, saveWarehouseInfo);

// =============================
//  Get Warehouse Info
// =============================
// Option 1: Get all Warehouse Info (for Admin)
router.get("/", verifyToken, getWarehouseInfo);

// Option 2: Get Warehouse Info for a specific user
router.get("/getByUserId/:userId", verifyToken, getWarehouseInfo);

export default router;
