// src/models/basicInfo.model.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const BasicInfo = sequelize.define(
    "BasicInfo",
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
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          isEmail: { msg: "Please provide a valid email address" },
        },
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: { is: /^[0-9]{10,15}$/ },
      },
      gender: {
        type: DataTypes.ENUM("male", "female", "other"),
        allowNull: true,
      },
    },
    {
      tableName: "basic_info",
      timestamps: true,
      underscored: true,
    }
  );

  return BasicInfo;
};
