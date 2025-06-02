const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    book_id: {
        type: Number,
        required: true,
        trim: true,
    },
    book_title: {
        type: String,
        required: true,
    },
    book_category: {
        type: String,
        required: true,
    },
    book_description: {
        type: String,
        required: true,
    },
    book_author: {
        type: String,
        required: true,
    },
    user_id: {
        type: Number,
        required: true,
    },
    book_image_url: {
    type: String,
  },
});

const Book = mongoose.model('Book', bookSchema);
module.exports = Book;