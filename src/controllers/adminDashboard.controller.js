import { sequelize } from "../models/index.js";

// Admin Dashboard - Get KYC completion status for all users
export const getAllUserKycStatus = async (req, res) => {
  try {
    const query = `
      SELECT 
        b.user_id,
        b.name,
        b.email,
        b.phone,
        b.created_at,
        CASE 
          WHEN k.user_id IS NOT NULL 
            AND g.user_id IS NOT NULL 
            AND w.user_id IS NOT NULL 
          THEN 'COMPLETED'
          ELSE 'PENDING'
        END AS status
      FROM basic_info b
      LEFT JOIN kyc_details k ON b.user_id = k.user_id
      LEFT JOIN gst_info g ON b.user_id = g.user_id
      LEFT JOIN warehouse_info w ON b.user_id = w.user_id
      ORDER BY b.created_at DESC;
    `;

    const [results] = await sequelize.query(query);

    return res.status(200).json({
      message: "Admin dashboard data fetched successfully",
      total_users: results.length,
      data: results,
    });
  } catch (error) {
    console.error(" Error fetching admin dashboard data:", error);
    return res.status(500).json({
      message: "Server error while fetching admin dashboard data",
    });
  }
};
