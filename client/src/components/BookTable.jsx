import api from "../services/api"

function BookTable({ books, fetchBooks, setEditData }) {
  const handleDelete = async (id) => {
    const confirmDelete = confirm("Yakin ingin menghapus book?")

    if (!confirmDelete) return

    try {
      await api.delete(`/books/${id}`)
      fetchBooks()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow overflow-auto">
      <h2 className="text-xl font-bold mb-4">
        Book List
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-100">
            <th className="p-3 text-left">No</th>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Author</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book, index) => (
            <tr key={book.id} className="border-b">
              <td className="p-3">{index + 1}</td>

              <td className="p-3">{book.title}</td>

              <td className="p-3">{book.author}</td>

              <td className="p-3">{book.category}</td>

              <td className="p-3 flex gap-2">
                <button
                  onClick={() => setEditData(book)}
                  className="bg-yellow-500 text-white px-4 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(book.id)}
                  className="bg-red-500 text-white px-4 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BookTable