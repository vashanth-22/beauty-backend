const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name:          String,
  slug:          String,
  icon:          String,
  display_order: Number,
});
module.exports = mongoose.model('Category', schema);
