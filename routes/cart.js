const router = require('express').Router();
const Cart = require('../models/Cart');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, async (req, res) => {
  try {
    const items = await Cart.find({ user_id: req.user.id }).populate('product_id');
    res.json({ success: true, data: items });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;
    let item = await Cart.findOne({ user_id: req.user.id, product_id });
    if (item) {
      item.quantity = Math.min(item.quantity + quantity, 10);
      await item.save();
    } else {
      item = await Cart.create({ user_id: req.user.id, product_id, quantity });
    }
    res.json({ success: true, message: 'Added to cart', data: item });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.put('/', authMiddleware, async (req, res) => {
  try {
    const { cart_id, quantity } = req.body;
    const item = await Cart.findByIdAndUpdate(cart_id, { quantity }, { new: true });
    res.json({ success: true, data: item });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.delete('/', authMiddleware, async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.body.cart_id);
    res.json({ success: true, message: 'Removed from cart' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

module.exports = router;
