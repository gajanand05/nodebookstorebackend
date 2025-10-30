const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  company: { type: String, required: true },
  price: { type: Number, required: true },
});

module.exports = mongoose.model("books", bookSchema);