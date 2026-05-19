import { useState, useEffect, startTransition } from "react"
import api from "../services/api"

function BookForm({ fetchBooks, editData, setEditData }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
  })

  useEffect(() => {
    startTransition(() => {
      if (editData) {
        setForm({
          title: editData.title || "",
          author: editData.author || "",
          category: editData.category || "",
        })
      } else {
        setForm({
          title: "",
          author: "",
          category: "",
        })
      }
    })
  }, [editData])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.title || !form.author) {
      alert("Title dan Author wajib diisi")
      return
    }

    try {
      if (editData) {
        await api.put(`/books/${editData.id}`, form)
        alert("Book updated")
      } else {
        await api.post("/books", form)
        alert("Book added")
      }

      setForm({
        title: "",
        author: "",
        category: "",
      })

      setEditData(null)
      fetchBooks()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">
        {editData ? "Edit Book" : "Add Book"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2"
        />

        <button
          type="submit"
          className="bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-slate-700"
        >
          {editData ? "Update Book" : "Add Book"}
        </button>
      </form>
    </div>
  )
}

export default BookForm