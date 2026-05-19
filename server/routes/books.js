const express = require("express")
const router = express.Router()
const db = require("../db")

// GET
router.get("/", (req, res) => {
  db.query("SELECT * FROM books", (err, result) => {
    if (err) return res.status(500).json(err)

    res.json(result)
  })
})

// POST
router.post("/", (req, res) => {
  const { title, author, category } = req.body

  const sql =
    "INSERT INTO books (title, author, category) VALUES (?, ?, ?)"

  db.query(sql, [title, author, category], (err, result) => {
    if (err) return res.status(500).json(err)

    res.json({
      message: "Book added",
    })
  })
})

// PUT
router.put("/:id", (req, res) => {
  const { title, author, category } = req.body

  const sql =
    "UPDATE books SET title=?, author=?, category=? WHERE id=?"

  db.query(
    sql,
    [title, author, category, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err)

      res.json({
        message: "Book updated",
      })
    }
  )
})

// DELETE
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM books WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err)

      res.json({
        message: "Book deleted",
      })
    }
  )
})

module.exports = router