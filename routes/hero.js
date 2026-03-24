const router = require('express').Router();
const HeroSlide = require('../models/HeroSlide');

router.get('/', async (req, res) => {
  try {
    const slides = await HeroSlide.find({ is_active: true }).sort({ order: 1 });
    res.json({ success: true, data: slides });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

module.exports = router;
