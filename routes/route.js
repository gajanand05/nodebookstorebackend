const express = require("express");
const router = express.Router();
const { getBooks, addBook, deleteBook,getBookById,updateBook } = require("../controllers/bookController");
const { addContact, getContacts ,deleteContact} = require("../controllers/contactController");
const { createUser, getUsers } = require("../controllers/userController");
const { loginUser } = require("../controllers/loginController");


router.get("/books",getBooks);
router.post("/addbook", addBook);
router.delete("/deletebook/:id", deleteBook); 
router.put("/updatebook/:id", updateBook);
router.get("/getbook/:id", getBookById);

router.post("/contact", addContact);
router.get("/contact", getContacts);
router.delete("/contact/:id", deleteContact);

// user registration + login
router.post("/users/register", createUser);
router.post("/users/login", loginUser);
// get all users
router.get("/users", getUsers);

module.exports = router;  