import { DataTypes } from "sequelize";

export default (sequelize) => {
  const WarehouseInfo = sequelize.define(
    "WarehouseInfo",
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
      gst_info_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "gst_info",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      warehouse_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      contact_person_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      contact_person_mobile: {
        type: DataTypes.STRING,
        allowNull: false,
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
      tableName: "warehouse_info",
      timestamps: true,
      underscored: true,
    }
  );

  return WarehouseInfo;
};
