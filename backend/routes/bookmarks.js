const express = require('express');
const { isValidObjectId } = require('mongoose');
const Bookmark = require('../models/Bookmark');
const Movie = require('../models/Movie');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET user bookmarks
router.get('/', protect, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ userId: req.user._id }).populate('movieId');
    res.json(bookmarks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add bookmark
router.post('/:movieId', protect, async (req, res) => {
  try {
    if (!isValidObjectId(req.params.movieId)) return res.status(400).json({ message: 'Invalid movie ID' });
    const movie = await Movie.findById(req.params.movieId);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    const existing = await Bookmark.findOne({ userId: req.user._id, movieId: req.params.movieId });
    if (existing) return res.status(400).json({ message: 'Already bookmarked' });

    const bookmark = await Bookmark.create({ userId: req.user._id, movieId: req.params.movieId });
    await bookmark.populate('movieId');
    res.status(201).json(bookmark);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE remove bookmark
router.delete('/:movieId', protect, async (req, res) => {
  try {
    if (!isValidObjectId(req.params.movieId)) return res.status(400).json({ message: 'Invalid movie ID' });
    const bookmark = await Bookmark.findOneAndDelete({
      userId: req.user._id,
      movieId: req.params.movieId,
    });
    if (!bookmark) return res.status(404).json({ message: 'Bookmark not found' });
    res.json({ message: 'Bookmark removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET check if bookmarked
router.get('/check/:movieId', protect, async (req, res) => {
  try {
    if (!isValidObjectId(req.params.movieId)) return res.status(400).json({ message: 'Invalid movie ID' });
    const bookmark = await Bookmark.findOne({
      userId: req.user._id,
      movieId: req.params.movieId,
    });
    res.json({ bookmarked: !!bookmark });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
