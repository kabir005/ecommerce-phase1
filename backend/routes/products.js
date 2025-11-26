const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products
// Query params:
//  - page (default 1)
//  - limit (default 20)
//  - category (optional)
//  - priceMin, priceMax (optional)
router.get('/', async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 20);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.priceMin || req.query.priceMax) {
      filter.price = {};
      if (req.query.priceMin) filter.price.$gte = Number(req.query.priceMin);
      if (req.query.priceMax) filter.price.$lte = Number(req.query.priceMax);
    }
    // simple text search
    if (req.query.search) filter.name = { $regex: req.query.search, $options: 'i' };

    const [items, total] = await Promise.all([
      Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Product.countDocuments(filter)
    ]);

    res.json({
      page, limit, totalPages: Math.ceil(total/limit), total, items
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
