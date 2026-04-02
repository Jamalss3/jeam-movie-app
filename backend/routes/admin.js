const express = require('express');
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const { isValidObjectId } = require('mongoose');
const Admin = require('../models/Admin');
const Movie = require('../models/Movie');
const User = require('../models/User');
const Category = require('../models/Category');
const Bookmark = require('../models/Bookmark');
const { adminProtect, requirePermission } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

// Helper: sanitize user-provided string for use in queries
const sanitizeStr = (val) => (typeof val === 'string' ? val.replace(/[${}]/g, '') : undefined);

const generateAdminToken = (id) =>
  jwt.sign({ id }, process.env.JWT_ADMIN_SECRET || process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// Admin login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
  ],
  validate,
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const admin = await Admin.findOne({ email });
      if (!admin || !(await admin.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      if (!admin.isActive) return res.status(401).json({ message: 'Account deactivated' });

      admin.lastLogin = new Date();
      await admin.save();

      res.json({ token: generateAdminToken(admin._id), admin });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// Get admin profile
router.get('/me', adminProtect, (req, res) => res.json(req.admin));

// Dashboard stats
router.get('/stats', adminProtect, async (req, res) => {
  try {
    const [totalMovies, totalUsers, totalBookmarks, totalCategories, recentMovies, recentUsers] =
      await Promise.all([
        Movie.countDocuments(),
        User.countDocuments(),
        Bookmark.countDocuments(),
        Category.countDocuments(),
        Movie.find().sort('-createdAt').limit(5).select('title poster rating createdAt'),
        User.find().sort('-createdAt').limit(5).select('name email createdAt'),
      ]);

    res.json({
      totalMovies,
      totalUsers,
      totalBookmarks,
      totalCategories,
      recentMovies,
      recentUsers,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---- Movie Management ----
router.get('/movies', adminProtect, requirePermission('movies'), async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const query = {};
    if (search) query.$text = { $search: sanitizeStr(search) };
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 20));
    const skip = (pageNum - 1) * limitNum;
    const [movies, total] = await Promise.all([
      Movie.find(query).sort('-createdAt').skip(skip).limit(limitNum),
      Movie.countDocuments(query),
    ]);
    res.json({ movies, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/movies', adminProtect, requirePermission('movies'), async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/movies/:id', adminProtect, requirePermission('movies'), async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ID' });
    const {
      title, description, genres, poster, backdrop, rating, releaseDate, duration,
      director, cast, type, seasons, episodes, language, country,
      featured, trending, isActive, trailer,
    } = req.body;
    const update = {
      title, description, genres, poster, backdrop, rating, releaseDate, duration,
      director, cast, type, seasons, episodes, language, country,
      featured, trending, isActive, trailer,
    };
    const movie = await Movie.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/movies/:id', adminProtect, requirePermission('movies'), async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ID' });
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json({ message: 'Movie deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---- Category Management ----
router.get('/categories', adminProtect, requirePermission('categories'), async (req, res) => {
  try {
    const categories = await Category.find().populate('featuredMovies', 'title poster');
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/categories', adminProtect, requirePermission('categories'), async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/categories/:id', adminProtect, requirePermission('categories'), async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ID' });
    const { name, description, featuredMovies, isActive } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description, featuredMovies, isActive },
      { new: true, runValidators: true }
    );
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete(
  '/categories/:id',
  adminProtect,
  requirePermission('categories'),
  async (req, res) => {
    try {
      if (!isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ID' });
      const category = await Category.findByIdAndDelete(req.params.id);
      if (!category) return res.status(404).json({ message: 'Category not found' });
      res.json({ message: 'Category deleted' });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// ---- User Management ----
router.get('/users', adminProtect, requirePermission('users'), async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 20));
    const skip = (pageNum - 1) * limitNum;
    const [users, total] = await Promise.all([
      User.find().sort('-createdAt').skip(skip).limit(limitNum).select('-password'),
      User.countDocuments(),
    ]);
    res.json({ users, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/users/:id', adminProtect, requirePermission('users'), async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid ID' });
    const { isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: Boolean(isActive) },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
