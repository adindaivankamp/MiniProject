const bcrypt = require("bcrypt");
const User = require("../models/User");

async function seedAdmin() {
  try {
    // Cek apakah admin sudah ada
    const admin = await User.findOne({
      where: {
        email: "admin@gmail.com",
      },
    });

    if (admin) {
      console.log("✅ Admin sudah ada.");
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // Simpan admin
    await User.create({
      name: "Administrator",
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    console.log("✅ Admin berhasil dibuat.");
  } catch (error) {
    console.error(error);
  }
}

module.exports = seedAdmin;