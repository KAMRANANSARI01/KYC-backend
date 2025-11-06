import { GstInfo } from "../models/index.js";
import dotenv from "dotenv";
import multer from "multer";
import cloudinary from "../utils/cloudinary.js";

dotenv.config();

//  Multer setup for file handling
const storage = multer.memoryStorage();
export const upload = multer({ storage });

//  Helper: Upload file buffer to Cloudinary
const uploadToCloudinary = (fileBuffer, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder }, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
    stream.end(fileBuffer);
  });
};

//  Create or update GST details
export const saveGstInfo = async (req, res) => {
  try {
    const { gst_number, trade_name, gst_type, address, pincode, country, state, city, user_id: bodyUserId } = req.body;

    //  Determine which user's data to save (admin or logged-in user)
    const userId = req.user.role === "admin" ? bodyUserId : req.user.id;
    if (!userId) return res.status(400).json({ message: "User ID is required" });

    //  Validate required fields
    if (!gst_number || !trade_name || !gst_type || !address || !pincode || !country || !state || !city) {
      return res.status(400).json({ message: "All fields are required" });
    }

    //  Upload file to Cloudinary if provided
    let gst_document = null;
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, "gst_docs");
      gst_document = result.secure_url;
    }

    //  Check if GST info already exists
    const existing = await GstInfo.findOne({ where: { user_id: userId } });

    let gstInfo;
    if (existing) {
      await existing.update({
        gst_number,
        trade_name,
        gst_type,
        address,
        pincode,
        country,
        state,
        city,
        gst_document: gst_document || existing.gst_document,
      });
      gstInfo = existing;
    } else {
      gstInfo = await GstInfo.create({
        user_id: userId,
        gst_number,
        trade_name,
        gst_type,
        address,
        pincode,
        country,
        state,
        city,
        gst_document,
      });
    }

    return res.status(200).json({
      message: "GST information saved successfully",
      gstInfo,
    });
  } catch (err) {
    console.error("Error saving GST info:", err);
    return res.status(500).json({ message: "Server error while saving GST info" });
  }
};

//  Fetch GST details
export const getGstInfo = async (req, res) => {
  try {
    //  Admin can view all or specific user's GST info
    if (req.user.role === "admin") {
      const { userId } = req.params;

      if (userId) {
        // Specific user
        const gstInfo = await GstInfo.findOne({ where: { user_id: userId } });
        if (!gstInfo) return res.status(404).json({ message: "GST info not found" });
        return res.status(200).json({ gstInfo });
      }

      // All users (admin only)
      const allGstInfo = await GstInfo.findAll();
      return res.status(200).json({ gstList: allGstInfo });
    }

    //  Regular user – only their own GST info
    const gstInfo = await GstInfo.findOne({ where: { user_id: req.user.id } });
    if (!gstInfo) return res.status(404).json({ message: "GST info not found" });
    return res.status(200).json({ gstInfo });
  } catch (err) {
    console.error("Error fetching GST info:", err);
    return res.status(500).json({ message: "Server error while fetching GST info" });
  }
};
