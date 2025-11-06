// src/models/kyc_details.model.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const KycDetails = sequelize.define(
    "KycDetails",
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
      store_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      pan_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      name_on_pan: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      dob: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      company_type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      business_type: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      pancard_document: {
        type: DataTypes.STRING, // store Cloudinary URL or local path
        allowNull: true,
      },
    },
    {
      tableName: "kyc_details",
      timestamps: true,
      underscored: true,
    }
  );

  return KycDetails;
};
