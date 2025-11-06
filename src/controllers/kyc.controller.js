import { KycDetails } from "../models/index.js";
import dotenv from "dotenv";
import multer from "multer";
import cloudinary from "../utils/cloudinary.js";

dotenv.config();

//  Multer for file handling
const storage = multer.memoryStorage();
export const upload = multer({ storage });

//  Helper: Upload buffer to Cloudinary
const uploadToCloudinary = (fileBuffer, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder }, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
    stream.end(fileBuffer);
  });
};

//  Create or update KYC details
export const saveKycDetails = async (req, res) => {
  try {
    const { store_name, pan_number, name_on_pan, dob, company_type, business_type, user_id: bodyUserId } = req.body;

    //  Use logged-in user's ID or admin's target ID
    const userId = req.user.role === "admin" ? bodyUserId : req.user.id;
    if (!userId) return res.status(400).json({ message: "User ID is required" });

    //  Validate inputs
    if (!store_name || !pan_number || !name_on_pan || !dob || !company_type || !business_type) {
      return res.status(400).json({ message: "All fields are required" });
    }

    //  Upload file if provided
    let pancard_document = null;
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, "kyc_docs");
      pancard_document = result.secure_url;
    }

    //  Check for existing record
    const existing = await KycDetails.findOne({ where: { user_id: userId } });

    let kyc;
    if (existing) {
      await existing.update({
        store_name,
        pan_number,
        name_on_pan,
        dob,
        company_type,
        business_type,
        pancard_document: pancard_document || existing.pancard_document,
      });
      kyc = existing;
    } else {
      kyc = await KycDetails.create({
        user_id: userId,
        store_name,
        pan_number,
        name_on_pan,
        dob,
        company_type,
        business_type,
        pancard_document,
      });
    }

    return res.status(200).json({
      message: "KYC details saved successfully",
      kyc,
    });
  } catch (err) {
    console.error("Error saving KYC details:", err);
    return res.status(500).json({ message: "Server error while saving KYC" });
  }
};

//  Fetch KYC detail
export const getKycDetails = async (req, res) => {
  try {
    //  Admin can see all or specific user
    if (req.user.role === "admin") {
      const { userId } = req.params;

      if (userId) {
        // Specific user
        const kyc = await KycDetails.findOne({ where: { user_id: userId } });
        if (!kyc) return res.status(404).json({ message: "KYC details not found" });
        return res.status(200).json({ kyc });
      }

      // All users (admin only)
      const allKyc = await KycDetails.findAll();
      return res.status(200).json({ kycList: allKyc });
    }

    //  Regular user – only their own KYC
    const kyc = await KycDetails.findOne({ where: { user_id: req.user.id } });
    if (!kyc) return res.status(404).json({ message: "KYC details not found" });
    return res.status(200).json({ kyc });
  } catch (err) {
    console.error("Error fetching KYC details:", err);
    return res.status(500).json({ message: "Server error while fetching KYC" });
  }
};
