const express = require('express');
const router = express.Router();
const Vendor = require('../models/Vendor');

router.get('/', async (req, res) => {
  try {
    const { 
      type, locality, minPrice, maxPrice, 
      minRating, minReviews, award, 
      page = 1, limit = 20 
    } = req.query;

    const filter = {};
    if (type) filter.type = type;
    if (locality) filter.locality = { $regex: locality, $options: 'i' };
    if (minPrice) filter.price = { ...filter.price, $gte: parseInt(minPrice) };
    if (maxPrice) filter.price = { ...filter.price, $lte: parseInt(maxPrice) };
    if (minRating) filter.rating = { $gte: parseFloat(minRating) };
    if (minReviews) filter.reviews = { $gte: parseInt(minReviews) };
    if (award === 'true') filter.hasAward = true;

    const vendors = await Vendor.find(filter)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Vendor.countDocuments(filter);

    res.json({
      results: vendors,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;