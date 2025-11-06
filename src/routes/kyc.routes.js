import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { getKycDetails, saveKycDetails } from "../controllers/kyc.controller.js";
import { upload } from "../middleware/upload.middleware.js";


const router = express.Router();

// =============================
//  Create or Update KYC Details (Admin or User)
// =============================
router.post("/save", verifyToken, upload.single("pancard_document"), saveKycDetails);

// =============================
//  Get KYC Details
// =============================
// Option 1: Get all KYC (for Admin)
router.get("/", verifyToken, getKycDetails);

// Option 2: Get KYC for a specific user
router.get("/:userId", verifyToken, getKycDetails);

export default router;
