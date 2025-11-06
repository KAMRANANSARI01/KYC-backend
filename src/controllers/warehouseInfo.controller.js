import { WarehouseInfo, GstInfo } from "../models/index.js";

//  Create or update Warehouse Info
export const saveWarehouseInfo = async (req, res) => {
  try {
    const { gst_info_id, warehouse_name, contact_person_name, contact_person_mobile, address, pincode, country, state, city, user_id: bodyUserId } = req.body;

    //  Determine user ID (admin can act for others)
    const userId = req.user.role === "admin" ? bodyUserId : req.user.id;
    if (!userId) return res.status(400).json({ message: "User ID is required" });

    //  Validate required fields
    if (!gst_info_id || !warehouse_name || !contact_person_name || !contact_person_mobile || !address || !pincode || !country || !state || !city) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // //  Verify GST Info foreign key exists
    // const gstExists = await GstInfo.findByPk(gst_number);
    // if (!gstExists) return res.status(404).json({ message: "GST Info not found" });

    // Step 1: Find the GST Info record by gst_number
    const gstInfo = await GstInfo.findOne({
      where: { gst_number: gst_info_id },
    });

    if (!gstInfo) {
      return res.status(404).json({ message: "GST Info not found" });
    }

    //  Check if Warehouse Info already exists for this user
    const existing = await WarehouseInfo.findOne({ where: { user_id: userId } });

    let warehouseInfo;
    if (existing) {
      await existing.update({
        gst_info_id: gstInfo.id,
        warehouse_name,
        contact_person_name,
        contact_person_mobile,
        address,
        pincode,
        country,
        state,
        city,
      });
      warehouseInfo = existing;
    } else {
      warehouseInfo = await WarehouseInfo.create({
        user_id: userId,
        gst_info_id: gstInfo.id,
        warehouse_name,
        contact_person_name,
        contact_person_mobile,
        address,
        pincode,
        country,
        state,
        city,
      });
    }

    return res.status(200).json({
      message: "Warehouse information saved successfully",
      warehouseInfo,
    });
  } catch (err) {
    console.error("Error saving Warehouse Info:", err);
    return res.status(500).json({ message: "Server error while saving warehouse info" + err.message });
  }
};

//  Fetch Warehouse Info
export const getWarehouseInfo = async (req, res) => {
  try {
    //  Admin can view all or specific user's warehouse info
    if (req.user.role === "admin") {
      const { userId } = req.params;

      if (userId) {
        const warehouseInfo = await WarehouseInfo.findOne({ where: { user_id: userId } });
        if (!warehouseInfo) return res.status(404).json({ message: "Warehouse info not found" });
        return res.status(200).json({ warehouseInfo });
      }

      const allWarehouseInfo = await WarehouseInfo.findAll();
      return res.status(200).json({ warehouseList: allWarehouseInfo });
    }

    //  Regular user – only their own warehouse info
    const warehouseInfo = await WarehouseInfo.findOne({ where: { user_id: req.user.id } });
    if (!warehouseInfo) return res.status(404).json({ message: "Warehouse info not found" });

    return res.status(200).json({ warehouseInfo });
  } catch (err) {
    console.error("Error fetching Warehouse Info:", err);
    return res.status(500).json({ message: "Server error while fetching warehouse info" });
  }
};
