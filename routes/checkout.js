const router = require('express').Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const authMiddleware = require('../middleware/auth');

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { items, subtotal, shipping_charge, total_amount, shipping_address, payment_method } = req.body;
    const order_number = 'ORD-' + Date.now();
    const order = await Order.create({
      user_id: req.user.id,
      order_number,
      items,
      subtotal,
      shipping_charge,
      total_amount,
      shipping_address,
      payment_method,
      status: 'pending',
    });
    await Cart.deleteMany({ user_id: req.user.id });
    res.json({ success: true, message: 'Order placed successfully', data: order });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

module.exports = router;
