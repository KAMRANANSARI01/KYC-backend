import { Sequelize } from "sequelize";
import dotenv from "dotenv";

// Import all models
import UserModel from "./user.model.js";
import BasicInfoModel from "./basicInfo.model.js";
import KycDetailsModel from "./kyc_details.model.js";
import GstInfoModel from "./gst_info.model.js";
import WarehouseInfoModel from "./warehouse_info.model.js";
import ConfigModel from "./config.model.js";

dotenv.config();

//  Initialize database connection
export const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST,
  dialect: process.env.DB_DIALECT,
  logging: false, // set to true for debugging
});

//  Initialize models
export const User = UserModel(sequelize);
export const BasicInfo = BasicInfoModel(sequelize);
export const KycDetails = KycDetailsModel(sequelize);
export const GstInfo = GstInfoModel(sequelize);
export const WarehouseInfo = WarehouseInfoModel(sequelize);
export const Config = ConfigModel(sequelize);

//  Define associations

// --- Basic Info (Step 1)
User.hasOne(BasicInfo, {
  foreignKey: "user_id",
  as: "basicInfo",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

BasicInfo.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

// --- KYC Details (Step 2)
User.hasOne(KycDetails, {
  foreignKey: "user_id",
  as: "kycDetails",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

KycDetails.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

// --- GST Info (Step 3)
User.hasOne(GstInfo, {
  foreignKey: "user_id",
  as: "gstInfo",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

GstInfo.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

User.hasOne(WarehouseInfo, {
  foreignKey: "user_id",
  as: "warehouseInfo",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

WarehouseInfo.belongsTo(User, {
  foreignKey: "user_id",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

//  Link GST Info → Warehouse Info (foreign key gst_info_id)
GstInfo.hasOne(WarehouseInfo, {
  foreignKey: "gst_info_id",
  as: "warehouseDetails",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

WarehouseInfo.belongsTo(GstInfo, {
  foreignKey: "gst_info_id",
  as: "gstInfo",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
//  Optional: sync models only during development
// await sequelize.sync({ alter: true });

export default {
  sequelize,
  User,
  BasicInfo,
  KycDetails,
  GstInfo,
  WarehouseInfo,
  Config,
};
