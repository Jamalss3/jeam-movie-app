const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  },
  { timestamps: true }
);

bookmarkSchema.index({ userId: 1, movieId: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);
