const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['Announcement', 'News', 'Upcoming Event', 'Notice'],
      default: 'News',
    },
    date: { type: Date, default: Date.now },
    summary: { type: String, required: true, trim: true },
    details: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('News', newsSchema);
