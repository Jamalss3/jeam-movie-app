const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

// Helper: sanitize string to prevent injection
const sanitizeStr = (val) => (typeof val === 'string' ? val.replace(/[${}]/g, '') : undefined);

// GET all movies with filters/search/pagination
router.get('/', async (req, res) => {
  try {
    const {
      search,
      genre,
      type,
      featured,
      trending,
      page = 1,
      limit = 20,
      sort = '-createdAt',
    } = req.query;

    const query = { isActive: true };
    if (search) query.$text = { $search: sanitizeStr(search) };
    if (genre) query.genres = { $in: [sanitizeStr(genre)] };
    if (type && ['movie', 'series'].includes(type)) query.type = type;
    if (featured !== undefined) query.featured = featured === 'true';
    if (trending !== undefined) query.trending = trending === 'true';

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 20));
    const skip = (pageNum - 1) * limitNum;

    const allowedSorts = ['-createdAt', 'createdAt', '-rating', 'rating', '-releaseDate', 'releaseDate', 'title'];
    const safeSort = allowedSorts.includes(sort) ? sort : '-createdAt';

    const [movies, total] = await Promise.all([
      Movie.find(query).sort(safeSort).skip(skip).limit(limitNum),
      Movie.countDocuments(query),
    ]);

    res.json({
      movies,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single movie
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET featured movies
router.get('/featured/list', async (req, res) => {
  try {
    const movies = await Movie.find({ featured: true, isActive: true }).limit(10);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET trending movies
router.get('/trending/list', async (req, res) => {
  try {
    const movies = await Movie.find({ trending: true, isActive: true }).limit(10);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
