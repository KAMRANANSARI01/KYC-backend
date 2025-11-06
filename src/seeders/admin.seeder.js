// src/seeders/admin.seeder.js
import { User } from "../models/index.js";

export const seedAdmin = async () => {
  try {
    //  Check if admin already exists
    const existingAdmin = await User.findOne({ where: { role: "admin" } });
    if (existingAdmin) {
      console.log(" Admin already exists, skipping seeding.");
      return;
    }

    //  Let model hook hash automatically
    await User.create({
      name: "Super Admin",
      email: "admin@example.com",
      password: "Admin@123", //  plain password
      role: "admin",
    });

    console.log(" Default admin created: admin@example.com / Admin@123");
  } catch (err) {
    console.error(" Error seeding admin:", err);
  }
};
