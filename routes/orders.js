const router = require('express').Router();
const Order = require('../models/Order');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, async (req, res) => {
  try {
    const { id } = req.query;
    if (id) {
      const order = await Order.findById(id);
      return res.json({ success: true, data: order });
    }
    const orders = await Order.find({ user_id: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

module.exports = router;
