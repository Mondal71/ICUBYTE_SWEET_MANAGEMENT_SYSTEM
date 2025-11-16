const express = require('express');
const router = express.Router();
const { body, validationResult, query } = require('express-validator');
const Sweet = require('../models/Sweet');
const { auth, admin } = require('../middleware/auth');

// @route   POST /api/sweets
// @desc    Add a new sweet
// @access  Protected (Admin)
router.post(
  '/',
  auth,
  admin,
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('category')
      .isIn(['chocolate', 'candy', 'cake', 'cookie', 'ice-cream', 'other'])
      .withMessage('Invalid category'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('quantity').optional().isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, category, price, quantity = 0, description } = req.body;

      // Check if sweet with same name already exists
      const existingSweet = await Sweet.findOne({ name });
      if (existingSweet) {
        return res.status(400).json({ message: 'Sweet with this name already exists' });
      }

      const sweet = new Sweet({
        name,
        category,
        price,
        quantity,
        description,
      });

      await sweet.save();

      res.status(201).json({
        message: 'Sweet added successfully',
        sweet,
      });
    } catch (error) {
      console.error('Add sweet error:', error);
      res.status(500).json({ message: 'Server error while adding sweet' });
    }
  }
);

// @route   GET /api/sweets
// @desc    Get all sweets
// @access  Protected
router.get('/', auth, async (req, res) => {
  try {
    const sweets = await Sweet.find().sort({ createdAt: -1 });
    res.json({ sweets });
  } catch (error) {
    console.error('Get sweets error:', error);
    res.status(500).json({ message: 'Server error while fetching sweets' });
  }
});

// @route   GET /api/sweets/search
// @desc    Search sweets by name, category, or price range
// @access  Protected
router.get(
  '/search',
  auth,
  [
    query('name').optional().trim(),
    query('category').optional().isIn(['chocolate', 'candy', 'cake', 'cookie', 'ice-cream', 'other']),
    query('minPrice').optional().isFloat({ min: 0 }),
    query('maxPrice').optional().isFloat({ min: 0 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, category, minPrice, maxPrice } = req.query;
      const query = {};

      if (name) {
        query.name = { $regex: name, $options: 'i' };
      }

      if (category) {
        query.category = category;
      }

      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = parseFloat(minPrice);
        if (maxPrice) query.price.$lte = parseFloat(maxPrice);
      }

      const sweets = await Sweet.find(query).sort({ createdAt: -1 });
      res.json({ sweets, count: sweets.length });
    } catch (error) {
      console.error('Search sweets error:', error);
      res.status(500).json({ message: 'Server error while searching sweets' });
    }
  }
);

// @route   GET /api/sweets/:id
// @desc    Get a single sweet by ID
// @access  Protected
router.get('/:id', auth, async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    res.json({ sweet });
  } catch (error) {
    console.error('Get sweet error:', error);
    res.status(500).json({ message: 'Server error while fetching sweet' });
  }
});

// @route   PUT /api/sweets/:id
// @desc    Update a sweet
// @access  Protected (Admin)
router.put(
  '/:id',
  auth,
  admin,
  [
    body('name').optional().trim().notEmpty(),
    body('category').optional().isIn(['chocolate', 'candy', 'cake', 'cookie', 'ice-cream', 'other']),
    body('price').optional().isFloat({ min: 0 }),
    body('quantity').optional().isInt({ min: 0 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, category, price, quantity, description } = req.body;

      // Check if sweet exists
      let sweet = await Sweet.findById(req.params.id);
      if (!sweet) {
        return res.status(404).json({ message: 'Sweet not found' });
      }

      // If name is being updated, check if new name already exists
      if (name && name !== sweet.name) {
        const existingSweet = await Sweet.findOne({ name });
        if (existingSweet) {
          return res.status(400).json({ message: 'Sweet with this name already exists' });
        }
      }

      // Update sweet
      if (name) sweet.name = name;
      if (category) sweet.category = category;
      if (price !== undefined) sweet.price = price;
      if (quantity !== undefined) sweet.quantity = quantity;
      if (description !== undefined) sweet.description = description;

      await sweet.save();

      res.json({
        message: 'Sweet updated successfully',
        sweet,
      });
    } catch (error) {
      console.error('Update sweet error:', error);
      res.status(500).json({ message: 'Server error while updating sweet' });
    }
  }
);

// @route   DELETE /api/sweets/:id
// @desc    Delete a sweet
// @access  Protected (Admin)
router.delete('/:id', auth, admin, async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    await sweet.deleteOne();
    res.json({ message: 'Sweet deleted successfully' });
  } catch (error) {
    console.error('Delete sweet error:', error);
    res.status(500).json({ message: 'Server error while deleting sweet' });
  }
});

// @route   POST /api/sweets/:id/purchase
// @desc    Purchase a sweet (decrease quantity)
// @access  Protected
router.post('/:id/purchase', auth, async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    const quantityToPurchase = req.body.quantity || 1;

    if (sweet.quantity < quantityToPurchase) {
      return res.status(400).json({
        message: `Insufficient stock. Only ${sweet.quantity} items available.`,
      });
    }

    sweet.quantity -= quantityToPurchase;
    await sweet.save();

    res.json({
      message: 'Purchase successful',
      sweet,
    });
  } catch (error) {
    console.error('Purchase error:', error);
    res.status(500).json({ message: 'Server error during purchase' });
  }
});

// @route   POST /api/sweets/:id/restock
// @desc    Restock a sweet (increase quantity)
// @access  Protected (Admin)
router.post(
  '/:id/restock',
  auth,
  admin,
  [body('quantity').isInt({ min: 1 }).withMessage('Restock quantity must be at least 1')],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const sweet = await Sweet.findById(req.params.id);
      if (!sweet) {
        return res.status(404).json({ message: 'Sweet not found' });
      }

      const quantityToAdd = req.body.quantity;
      sweet.quantity += quantityToAdd;
      await sweet.save();

      res.json({
        message: 'Restock successful',
        sweet,
      });
    } catch (error) {
      console.error('Restock error:', error);
      res.status(500).json({ message: 'Server error during restock' });
    }
  }
);

module.exports = router;

