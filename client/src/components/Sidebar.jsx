import { BookOpen } from "lucide-react"

function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen p-5">
      <div className="flex items-center gap-2 mb-10">
        <BookOpen />
        <h2 className="text-xl font-bold">Book Manager</h2>
      </div>

      <ul className="space-y-4">
        <li className="bg-slate-800 px-4 py-3 rounded-lg cursor-pointer">
          Dashboard
        </li>

        <li className="hover:bg-slate-800 px-4 py-3 rounded-lg cursor-pointer transition">
          Books
        </li>
      </ul>
    </div>
  )
}

export default Sidebar