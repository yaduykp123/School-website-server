const Enquiry = require('../models/Enquiry');

exports.createEnquiry = async (req, res) => {
  try {
    const { name, email, phone, type, studentClass, position, preferredDate, message } =
      req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ message: 'Please fill in name, email, phone, and message.' });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      type: type || 'Admission',
      studentClass,
      position,
      preferredDate,
      message,
    });

    res.status(201).json({
      message: 'Thank you! Your enquiry has been submitted.',
      enquiry,
    });
  } catch (err) {
    res.status(500).json({ message: 'Could not submit enquiry.' });
  }
};

exports.getEnquiries = async (req, res) => {
  try {
    const filter = req.query.type ? { type: req.query.type } : {};
    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load enquiries.' });
  }
};

exports.updateEnquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['New', 'Reviewed', 'Resolved'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const updated = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Enquiry not found.' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update enquiry.' });
  }
};

exports.deleteEnquiry = async (req, res) => {
  try {
    const deleted = await Enquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Enquiry not found.' });
    }
    res.json({ message: 'Enquiry deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete enquiry.' });
  }
};
