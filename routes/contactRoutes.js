const express = require('express');
const router = express.Router();
const { getContactInfo, updateContactInfo } = require('../controllers/contactController');
const protectAdmin = require('../middleware/auth');

router.get('/', getContactInfo);
router.put('/', protectAdmin, updateContactInfo);

module.exports = router;
