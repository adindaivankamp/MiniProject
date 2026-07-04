import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import BookViewModel from "../viewmodels/BookViewModel";
import useAuthStore from "../stores/authStore";

function BookPageRHF() {
  const navigate = useNavigate();

  const logout = useAuthStore((state) => state.logout);

  const {
    books,
    createBook,
    updateBook,
    deleteBook,
  } = BookViewModel();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  const [editId, setEditId] = useState(null);

  const onSubmit = async (data) => {
    try {
      if (editId) {
        await updateBook(editId, data);
      } else {
        await createBook(data);
      }

      reset();

      setEditId(null);
    } catch (error) {
      console.log(error);
      alert("Terjadi kesalahan.");
    }
  };

  const handleEdit = (book) => {
    setEditId(book.id);

    setValue("title", book.title);
    setValue("author", book.author);
    setValue("publisher", book.publisher);
    setValue("year", book.year);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Apakah Anda yakin ingin menghapus buku ini?"
    );

    if (confirmDelete) {
      await deleteBook(id);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleCancel = () => {
    reset();
    setEditId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          CRUD Buku (React Hook Form)
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow rounded-lg p-6 mb-8"
      >

        <div className="grid grid-cols-2 gap-4">

          {/* Judul */}
          <div>
            <input
              type="text"
              placeholder="Judul Buku"
              className="border w-full p-2 rounded"
              {...register("title", {
                required: "Judul wajib diisi",
              })}
            />

            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Penulis */}
          <div>
            <input
              type="text"
              placeholder="Penulis"
              className="border w-full p-2 rounded"
              {...register("author", {
                required: "Penulis wajib diisi",
              })}
            />

            {errors.author && (
              <p className="text-red-500 text-sm mt-1">
                {errors.author.message}
              </p>
            )}
          </div>

          {/* Penerbit */}
          <div>
            <input
              type="text"
              placeholder="Penerbit"
              className="border w-full p-2 rounded"
              {...register("publisher", {
                required: "Penerbit wajib diisi",
              })}
            />

            {errors.publisher && (
              <p className="text-red-500 text-sm mt-1">
                {errors.publisher.message}
              </p>
            )}
          </div>

          {/* Tahun */}
          <div>
            <input
              type="number"
              placeholder="Tahun"
              className="border w-full p-2 rounded"
              {...register("year", {
                required: "Tahun wajib diisi",
                min: {
                  value: 1900,
                  message: "Tahun tidak valid",
                },
              })}
            />

            {errors.year && (
              <p className="text-red-500 text-sm mt-1">
                {errors.year.message}
              </p>
            )}
          </div>

        </div>

        {/* Tombol */}
        <div className="flex gap-3 mt-5">

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded disabled:bg-gray-400"
          >
            {editId
              ? "Update Buku"
              : "Tambah Buku"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded"
            >
              Batal
            </button>
          )}

        </div>

      </form>

      {/* Tabel */}
      <table className="w-full bg-white shadow rounded-lg">

        <thead className="bg-gray-200">

          <tr>
            <th className="p-3">Judul</th>
            <th>Penulis</th>
            <th>Penerbit</th>
            <th>Tahun</th>
            <th>Aksi</th>
          </tr>

        </thead>

        <tbody>

          {books.length === 0 ? (

            <tr>
              <td
                colSpan="5"
                className="text-center p-5"
              >
                Belum ada data buku.
              </td>
            </tr>

          ) : (

            books.map((book) => (

              <tr
                key={book.id}
                className="border-t text-center"
              >

                <td className="p-3">
                  {book.title}
                </td>

                <td>
                  {book.author}
                </td>

                <td>
                  {book.publisher}
                </td>

                <td>
                  {book.year}
                </td>

                <td className="space-x-2">

                  <button
                    onClick={() => handleEdit(book)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(book.id)
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Hapus
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default BookPageRHF;