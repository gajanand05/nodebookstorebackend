const Book = require("../model/Books"); 
// GET all books (currently static demo, can replace with DB query later)
const getBooks = async (req, res) => {
  try {
    const books = await Book.find(); // fetch all documents from "books" collection
    res.status(200).json(books);     // send them as JSON
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ message: "Server error", error });
  } 
};


// POST add a new book
const addBook = async (req, res) => {
  const { title, category, company, price } = req.body;
  const newBook = new Book({ title, category, company, price });
  await newBook.save();
  res.status(201).json({ message: "Book added successfully", book: newBook });
};

// DELETE book by ID
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    await Book.findByIdAndDelete(id);
    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    console.error("Error fetching book:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// PUT - Update book by ID
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, company, price } = req.body;

    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { title, category, company, price },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book updated successfully", book: updatedBook });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getBooks, addBook ,deleteBook,getBookById,updateBook};