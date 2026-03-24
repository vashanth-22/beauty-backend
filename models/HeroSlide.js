const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  title:     String,
  subtitle:  String,
  image_url: String,
  link:      String,
  is_active: { type: Boolean, default: true },
  order:     Number,
});
module.exports = mongoose.model('HeroSlide', schema);
