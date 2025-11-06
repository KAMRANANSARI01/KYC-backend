// src/routes/config.routes.js
import express from "express";
import { saveConfig, updateConfig, getConfigById, getAllConfigs } from "../controllers/config.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js"; // optional if you have auth

const router = express.Router();

router.post("/save", verifyToken, saveConfig); // POST /config/save
router.put("/update/:id", verifyToken, updateConfig); // PUT /config/update/:id
router.get("/:id", verifyToken, getConfigById); // GET /config/:id
router.get("/", verifyToken, getAllConfigs); // GET /config

export default router;
