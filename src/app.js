// src/app.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./models/index.js";
import { seedAdmin } from "./seeders/admin.seeder.js";
import authRoutes from "./routes/auth.routes.js";
import kycRoutes from "./routes/kyc.routes.js";
import gstInfoRoutes from "./routes/gstInfo.routes.js";
import warehouseInfoRoutes from "./routes/warehouseInfo.routes.js";
import adminDashboardRoutes from "./routes/adminDashboard.routes.js";
import configRoutes from "./routes/config.routes.js";

dotenv.config();

const app = express();

// ========================
//  Middleware
// ========================
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*", //  can restrict later
    credentials: true,
  })
);

// ========================
//  Health Check
// ========================
app.get("/", (req, res) => {
  res.status(200).json({ message: "KYC API is running " });
});

// ========================
//  Routes
// ========================
app.use("/api/auth", authRoutes);
app.use("/api/kyc", kycRoutes);
app.use("/api/gstInfo", gstInfoRoutes);
app.use("/api/warehouse", warehouseInfoRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/config", configRoutes);
// ========================
//  Database Setup
// ========================
(async () => {
  try {
    await sequelize.authenticate();
    console.log(" Database connected successfully");

    await sequelize.sync();
    console.log(" Models synchronized");

    await seedAdmin();
    console.log(" Default admin seeded (if not present)");
  } catch (err) {
    console.error("Database connection or sync failed:", err);
  }
})();

export default app;
