const ContactInfo = require('../models/ContactInfo');

exports.getContactInfo = async (req, res) => {
  try {
    let info = await ContactInfo.findOne();
    if (!info) {
      info = await ContactInfo.create({});
    }
    res.json(info);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load contact information.' });
  }
};

exports.updateContactInfo = async (req, res) => {
  try {
    const allowedFields = [
      'schoolName',
      'address',
      'phone',
      'admissionsPhone',
      'email',
      'admissionsEmail',
      'whatsappNumber',
      'officeHours',
      'mapEmbedUrl',
    ];

    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    let info = await ContactInfo.findOne();
    if (!info) {
      info = await ContactInfo.create(updates);
    } else {
      Object.assign(info, updates);
      await info.save();
    }

    res.json({ message: 'Contact information updated.', info });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update contact information.' });
  }
};
