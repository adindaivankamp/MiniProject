import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookViewModel from "../viewmodels/BookViewModel";
import useAuthStore from "../stores/authStore";

function BookPage() {
  const navigate = useNavigate();

  const logout = useAuthStore((state) => state.logout);

  const {
    books,
    createBook,
    updateBook,
    deleteBook,
  } = BookViewModel();

  const [form, setForm] = useState({
    title: "",
    author: "",
    publisher: "",
    year: "",
  });

  const [editId, setEditId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await updateBook(editId, form);
    } else {
      await createBook(form);
    }

    setForm({
      title: "",
      author: "",
      publisher: "",
      year: "",
    });

    setEditId(null);
  };

  const handleEdit = (book) => {
    setEditId(book.id);

    setForm({
      title: book.title,
      author: book.author,
      publisher: book.publisher,
      year: book.year,
    });
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">
          CRUD Buku
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded shadow mb-8"
      >

        <div className="grid grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Judul"
            className="border p-2 rounded"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Penulis"
            className="border p-2 rounded"
            value={form.author}
            onChange={(e) =>
              setForm({
                ...form,
                author: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Penerbit"
            className="border p-2 rounded"
            value={form.publisher}
            onChange={(e) =>
              setForm({
                ...form,
                publisher: e.target.value,
              })
            }
          />

          <input
            type="number"
            placeholder="Tahun"
            className="border p-2 rounded"
            value={form.year}
            onChange={(e) =>
              setForm({
                ...form,
                year: e.target.value,
              })
            }
          />

        </div>

        <button
          className="bg-blue-600 text-white px-5 py-2 rounded mt-5"
        >
          {editId ? "Update Buku" : "Tambah Buku"}
        </button>

      </form>

      <table className="w-full bg-white rounded shadow">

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

          {books.map((book) => (

            <tr key={book.id} className="text-center border-t">

              <td className="p-3">{book.title}</td>
              <td>{book.author}</td>
              <td>{book.publisher}</td>
              <td>{book.year}</td>

              <td>

                <button
                  onClick={() => handleEdit(book)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteBook(book.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Hapus
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default BookPage;