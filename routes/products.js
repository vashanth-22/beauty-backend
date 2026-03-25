const router = require('express').Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  try {
    const { category, featured, trending, new_launch, search, id } = req.query;
    if (id) {
      const product = await Product.findById(id);
      if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
      return res.json({ success: true, data: product });
    }
    const filter = { is_active: true };
    if (category)   filter.category_slug = category;
    if (featured)   filter.is_featured = true;
    if (trending)   filter.is_trending = true;
    if (new_launch) filter.is_new_launch = true;
    if (search)     filter.name = { $regex: search, $options: 'i' };
    const { min_price, max_price } = req.query;
    if (min_price || max_price) {
      filter.price = {};
      if (min_price) filter.price.$gte = Number(min_price);
      if (max_price) filter.price.$lte = Number(max_price);
    }
    const { sort } = req.query;
    let sortObj = { createdAt: -1 };
    if (sort === 'price_low')  sortObj = { price: 1 };
    if (sort === 'price_high') sortObj = { price: -1 };
    if (sort === 'rating')     sortObj = { rating: -1 };
    if (sort === 'popular')    sortObj = { review_count: -1 };
    if (sort === 'name')       sortObj = { name: 1 };

    const products = await Product.find(filter).sort(sortObj);
    res.json({ success: true, message: 'Products fetched successfully', data: products, meta: { total: products.length } });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

module.exports = router;
