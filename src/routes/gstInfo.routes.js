import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
import { getGstInfo, saveGstInfo } from "../controllers/gstinfo.controller.js";

const router = express.Router();

// =============================
//  Create or Update GST Info (Admin or User)
// =============================
router.post("/save", verifyToken, upload.single("gst_document"), saveGstInfo);

// =============================
//  Get GST Info
// =============================
// Option 1: Get all GST Info (for Admin)
router.get("/", verifyToken, getGstInfo);

// Option 2: Get GST Info for a specific user
router.get("/:userId", verifyToken, getGstInfo);

export default router;