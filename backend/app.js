const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");
const User = require("./models/User");
const Book = require("./models/Book");
const seedAdmin = require("./seeders/seedAdmin");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");

const app = express();

// =======================
// Middleware
// =======================
app.use(cors());
app.use(express.json());
app.use("/api", authRoutes);
app.use("/api", bookRoutes);

// =======================
// Test Endpoint
// =======================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend berjalan",
  });
});

// =======================
// Menjalankan Server
// =======================
async function startServer() {
  try {
    // Test koneksi database
    await sequelize.authenticate();
    console.log("✅ Berhasil terhubung ke database MySQL");

    // Sinkronisasi semua model
    await sequelize.sync();
    console.log("✅ Semua tabel berhasil disinkronkan");

    // Membuat akun admin jika belum ada
    await seedAdmin();

    // Menjalankan Express
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Terjadi kesalahan saat menjalankan server");
    console.error(error);
  }
}

startServer();