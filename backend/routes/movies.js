const express = require('express');
const Movie = require('../models/Movie');
const { protect } = require('../middleware/auth');

const router = express.Router();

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
    if (search) query.$text = { $search: search };
    if (genre) query.genres = { $in: [genre] };
    if (type) query.type = type;
    if (featured !== undefined) query.featured = featured === 'true';
    if (trending !== undefined) query.trending = trending === 'true';

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [movies, total] = await Promise.all([
      Movie.find(query).sort(sort).skip(skip).limit(parseInt(limit)),
      Movie.countDocuments(query),
    ]);

    res.json({
      movies,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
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
