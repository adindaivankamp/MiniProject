import { useEffect } from "react";

import {
  getBooksApi,
  createBookApi,
  updateBookApi,
  deleteBookApi,
} from "../api/bookApi";

import useBookStore from "../stores/bookStore";

const BookViewModel = () => {
  const books = useBookStore((state) => state.books);
  const setBooks = useBookStore((state) => state.setBooks);

  const loadBooks = async () => {
    const response = await getBooksApi();

    if (response.success) {
      setBooks(response.data);
    }
  };

  const createBook = async (book) => {
    await createBookApi(book);
    loadBooks();
  };

  const updateBook = async (id, book) => {
    await updateBookApi(id, book);
    loadBooks();
  };

  const deleteBook = async (id) => {
    await deleteBookApi(id);
    loadBooks();
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return {
    books,
    createBook,
    updateBook,
    deleteBook,
  };
};

export default BookViewModel;