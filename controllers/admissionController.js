const Admission = require('../models/Admission');

exports.createAdmission = async (req, res) => {
  try {
    const {
      studentName,
      dob,
      gender,
      applyingClass,
      previousSchool,
      fatherName,
      motherName,
      contactNumber,
      email,
      address,
    } = req.body;

    if (
      !studentName ||
      !dob ||
      !gender ||
      !applyingClass ||
      !fatherName ||
      !motherName ||
      !contactNumber ||
      !email ||
      !address
    ) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    const admission = await Admission.create({
      studentName,
      dob,
      gender,
      applyingClass,
      previousSchool,
      fatherName,
      motherName,
      contactNumber,
      email,
      address,
      documentPath: req.file ? `/uploads/${req.file.filename}` : '',
      documentName: req.file ? req.file.originalname : '',
    });

    res.status(201).json({
      message: 'Admission application submitted successfully.',
      applicationId: admission._id,
      admission,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Could not save admission application.' });
  }
};

exports.getAdmissions = async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 });
    res.json(admissions);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch admission applications.' });
  }
};

exports.updateAdmissionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Reviewed', 'Approved', 'Rejected'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const updated = await Admission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update status.' });
  }
};

exports.deleteAdmission = async (req, res) => {
  try {
    const deleted = await Admission.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Application not found.' });
    }
    res.json({ message: 'Application deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete application.' });
  }
};
