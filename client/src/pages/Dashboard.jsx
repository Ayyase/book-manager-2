import { useEffect, useState } from "react"

import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import BookForm from "../components/BookForm"
import BookTable from "../components/BookTable"

import api from "../services/api"

function Dashboard() {
  const [books, setBooks] = useState([])
  const [editData, setEditData] = useState(null)

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books")
      setBooks(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    // call async fetch inside effect to avoid setting state synchronously in the effect body
    (async () => {
      await fetchBooks()
    })()
  }, [])

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6 grid lg:grid-cols-3 gap-6">
          <div>
            <BookForm
              fetchBooks={fetchBooks}
              editData={editData}
              setEditData={setEditData}
            />
          </div>

          <div className="lg:col-span-2">
            <BookTable
              books={books}
              fetchBooks={fetchBooks}
              setEditData={setEditData}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard