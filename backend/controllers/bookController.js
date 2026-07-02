const Book = require("../models/Book");

// GET semua buku
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.findAll();

    res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET buku berdasarkan ID
const getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Buku tidak ditemukan",
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// POST tambah buku
const createBook = async (req, res) => {
  try {
    const { title, author, publisher, year } = req.body;

    const book = await Book.create({
      title,
      author,
      publisher,
      year,
    });

    res.status(201).json({
      success: true,
      message: "Buku berhasil ditambahkan",
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// PUT update buku
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Buku tidak ditemukan",
      });
    }

    await book.update(req.body);

    res.status(200).json({
      success: true,
      message: "Data buku berhasil diperbarui",
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE buku
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Buku tidak ditemukan",
      });
    }

    await book.destroy();

    res.status(200).json({
      success: true,
      message: "Buku berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};