import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, BasicInfo } from "../models/index.js";
import dotenv from "dotenv";
dotenv.config();

/**
 * LOGIN CONTROLLER (Admin + Users)
 */
export const login = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    if (!email && !phone) {
      return res.status(400).json({ message: "Provide email or phone to login" });
    }

    //  Find user by email or phone
    const user = await User.findOne({
      where: email ? { email } : { phone },
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials1" });
    }

    //  Compare password correctly (field is 'password' now)
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Invalid credentials2" });
    }

    //  Generate JWT
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        email: user.email,
        phone: user.phone,
      },
      process.env.JWT_SECRET,
      { expiresIn: "12h" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * LOGOUT (client deletes token)
 */
export const logout = (req, res) => {
  return res.status(200).json({ message: "Logged out successfully" });
};

/**
 * CREATE USER (ADMIN ONLY)
 * Step 1 of 4-step KYC creation.
 * Saves both User credentials + Basic Info.
 */
export const createUser = async (req, res) => {
  try {
    const { name, email, phone, password, gender } = req.body;

    if (!name || (!email && !phone) || !password) {
      return res.status(400).json({
        message: "Name, password, and either email or phone are required",
      });
    }

    //  Check uniqueness
    const existingUser = await User.findOne({
      where: email ? { email } : { phone },
    });
    if (existingUser) {
      return res.status(400).json({
        message: `${email ? "Email" : "Phone"} already registered`,
      });
    }

    //  Create user (model hooks handle hashing)
    const newUser = await User.create({
      name,
      email: email || null,
      phone: phone || null,
      password,
      role: "user", // only admin and user roles exist
    });

    //  Create basic info entry
    await BasicInfo.create({
      user_id: newUser.id,
      name,
      email,
      phone,
      gender,
    });

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
      },
    });
  } catch (err) {
    console.error("User creation error:", err);
    return res.status(500).json({ message: "Server error while creating user" });
  }
};

//  Fetch Warehouse Info
export const getBasicInfo = async (req, res) => {
  try {
    //  Admin can view all or specific user's warehouse info
    if (req.user.role === "admin") {
      const { userId } = req.params;

      if (userId) {
        const basicInfo = await BasicInfo.findOne({ where: { user_id: userId } });
        if (!basicInfo) return res.status(404).json({ message: "basic info not found" });
        return res.status(200).json({ basicInfo });
      }

      const allbasicInfo = await BasicInfo.findAll();
      return res.status(200).json({ basicInfoList: allbasicInfo });
    }

    //  Regular user – only their own warehouse info
    const basicInfo = await BasicInfo.findOne({ where: { user_id: req.user.id } });
    if (!basicInfo) return res.status(404).json({ message: "basic info not found" });

    return res.status(200).json({ basicInfo });
  } catch (err) {
    console.error("Error fetching basic Info:", err);
    return res.status(500).json({ message: "Server error while fetching basic info" });
  }
};
