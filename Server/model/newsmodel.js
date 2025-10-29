const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  heading: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: String, required: true }, // store local path or filename
  writerName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('News', newsSchema);
