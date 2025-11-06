// src/models/config.model.js
import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Config = sequelize.define(
    "Config",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      config_key: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      config_value: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "config",
      timestamps: true,
      underscored: true,
    }
  );

  return Config;
};
