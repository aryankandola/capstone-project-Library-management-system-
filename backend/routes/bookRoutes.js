const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// Add Book
router.post("/", async (req, res) => {
    const book = new Book(req.body);
    await book.save();
    res.json(book);
});

// Get All Books
router.get("/", async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

// Delete Book
router.delete("/:id", async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
});

// Issue Book
router.put("/issue/:id", async (req, res) => {
    const book = await Book.findById(req.params.id);
    book.issued = true;
    await book.save();
    res.json(book);
});

module.exports = router;