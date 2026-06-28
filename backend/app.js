const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Backend berjalan",
  });
});

sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Berhasil terhubung ke database MySQL");
  })
  .catch((error) => {
    console.error("❌ Gagal terhubung ke database");
    console.error(error.message);
  });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});