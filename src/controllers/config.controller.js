// src/controllers/config.controller.js
import { Config } from "../models/index.js";

// ✅ Create / Save Config
export const saveConfig = async (req, res) => {
  try {
    const { config_key, config_value } = req.body;

    if (!config_key || !config_value) {
      return res.status(400).json({ message: "Both key and value are required" });
    }

    // Check if config_key already exists
    const existingConfig = await Config.findOne({ where: { config_key } });
    if (existingConfig) {
      return res.status(400).json({ message: "Config key already exists" });
    }

    const newConfig = await Config.create({ config_key, config_value });
    res.status(201).json({ message: "Config saved successfully", data: newConfig });
  } catch (error) {
    console.error("Error saving config:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Update Config
export const updateConfig = async (req, res) => {
  try {
    const { id } = req.params;
    const { config_key, config_value } = req.body;

    const config = await Config.findByPk(id);
    if (!config) {
      return res.status(404).json({ message: "Config not found" });
    }

    config.config_key = config_key || config.config_key;
    config.config_value = config_value || config.config_value;
    await config.save();

    res.status(200).json({ message: "Config updated successfully", data: config });
  } catch (error) {
    console.error("Error updating config:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Get Config by ID
export const getConfigById = async (req, res) => {
  try {
    const { id } = req.params;
    const config = await Config.findByPk(id);

    if (!config) {
      return res.status(404).json({ message: "Config not found" });
    }

    res.status(200).json(config);
  } catch (error) {
    console.error("Error fetching config:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Get All Configs
export const getAllConfigs = async (req, res) => {
  try {
    const configs = await Config.findAll({ order: [["id", "ASC"]] });
    res.status(200).json(configs);
  } catch (error) {
    console.error("Error fetching configs:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
