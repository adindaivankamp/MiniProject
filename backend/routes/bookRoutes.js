const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// Semua route menggunakan JWT
router.get("/books", verifyToken, getAllBooks);
router.get("/books/:id", verifyToken, getBookById);
router.post("/books", verifyToken, createBook);
router.put("/books/:id", verifyToken, updateBook);
router.delete("/books/:id", verifyToken, deleteBook);

module.exports = router;