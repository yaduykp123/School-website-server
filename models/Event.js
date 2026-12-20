const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Sports', 'Cultural', 'Competition', 'Celebration', 'Academic'],
      default: 'Academic',
    },
    date: { type: Date, required: true },
    location: { type: String, trim: true, default: 'School Campus' },
    description: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
