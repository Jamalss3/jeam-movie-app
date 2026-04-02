const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    genres: [{ type: String }],
    poster: { type: String, default: '' },
    backdrop: { type: String, default: '' },
    rating: { type: Number, min: 0, max: 10, default: 0 },
    releaseDate: { type: Date },
    cast: [
      {
        name: { type: String },
        character: { type: String },
        photo: { type: String, default: '' },
      },
    ],
    duration: { type: Number, default: 0 }, // in minutes
    director: { type: String, default: '' },
    trailer: { type: String, default: '' },
    type: { type: String, enum: ['movie', 'series'], default: 'movie' },
    seasons: { type: Number, default: 0 },
    episodes: { type: Number, default: 0 },
    language: { type: String, default: 'English' },
    country: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    trending: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

movieSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Movie', movieSchema);
