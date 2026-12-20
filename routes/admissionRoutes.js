const express = require('express');
const router = express.Router();
const {
  createAdmission,
  getAdmissions,
  updateAdmissionStatus,
  deleteAdmission,
} = require('../controllers/admissionController');
const protectAdmin = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', upload.single('document'), createAdmission);
router.get('/', protectAdmin, getAdmissions);
router.patch('/:id', protectAdmin, updateAdmissionStatus);
router.delete('/:id', protectAdmin, deleteAdmission);

module.exports = router;
