const mongoose = require('mongoose');

const contactInfoSchema = new mongoose.Schema(
  {
    schoolName: { type: String, default: 'RAYNOTT INTERNATIONAL SCHOOL' },
    address: { type: String, default: '' },
    phone: { type: String, default: '' },
    admissionsPhone: { type: String, default: '' },
    email: { type: String, default: '' },
    admissionsEmail: { type: String, default: '' },
    whatsappNumber: { type: String, default: '' },
    officeHours: { type: String, default: '' },
    mapEmbedUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ContactInfo', contactInfoSchema);
