// src/models/gst_info.model.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const GstInfo = sequelize.define(
    "GstInfo",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      gst_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      trade_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      gst_type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      gst_document: {
        type: DataTypes.STRING, // Cloudinary URL for the uploaded GST document
        allowNull: true,
      },
      address: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      pincode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      country: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      state: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      city: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "gst_info",
      timestamps: true,
      underscored: true,
    }
  );

  return GstInfo;
};
