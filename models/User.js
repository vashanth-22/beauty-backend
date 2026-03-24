const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone:    String,
  address:  String,
}, { timestamps: true });
module.exports = mongoose.model('User', schema);
