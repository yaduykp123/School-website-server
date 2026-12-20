const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['Admission', 'General', 'Contact', 'Career', 'Campus Visit'],
      default: 'Admission',
    },
    studentClass: { type: String, trim: true, default: '' },
    position: { type: String, trim: true, default: '' },
    preferredDate: { type: String, trim: true, default: '' },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['New', 'Reviewed', 'Resolved'],
      default: 'New',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
