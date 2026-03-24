const mongoose = require('mongoose');
const itemSchema = new mongoose.Schema({
  product_id:   String,
  product_name: String,
  image_url:    String,
  quantity:     Number,
  price:        Number,
  final_price:  Number,
});
const schema = new mongoose.Schema({
  user_id:          { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  order_number:     String,
  items:            [itemSchema],
  subtotal:         Number,
  shipping_charge:  Number,
  total_amount:     Number,
  status:           { type: String, default: 'pending' },
  shipping_address: Object,
  payment_method:   String,
}, { timestamps: true });
module.exports = mongoose.model('Order', schema);
