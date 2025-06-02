const mongoose = require('mongoose');

const AllbookSchema = new mongoose.Schema({
  book_id: {
    type: Number,
    unique: true
  },
  book_title: {
    type: String,
  },
  book_category: {
    type: String,
  },
  book_description: {
    type: String,
  },
  book_author: {
    type: String,
  },
  book_image_url: {
    type: String,
  },
});

const Allbooks = mongoose.model('AllBook', AllbookSchema);

module.exports = Allbooks;
