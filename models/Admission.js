const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true, trim: true },
    dob: { type: Date, required: true },
    gender: {
      type: String,
      required: true,
      enum: ['Male', 'Female', 'Other'],
    },
    applyingClass: { type: String, required: true, trim: true },
    previousSchool: { type: String, trim: true, default: '' },
    fatherName: { type: String, required: true, trim: true },
    motherName: { type: String, required: true, trim: true },
    contactNumber: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    address: { type: String, required: true, trim: true },
    documentPath: { type: String, default: '' },
    documentName: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Pending', 'Reviewed', 'Approved', 'Rejected'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Admission', admissionSchema);
