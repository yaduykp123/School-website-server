const express = require('express');
const router = express.Router();
const {
  loginAdmin,
  refreshAccessToken,
  logoutAdmin,
  getProfile,
  getDashboardStats,
} = require('../controllers/authController');
const protectAdmin = require('../middleware/auth');

router.post('/login', loginAdmin);
router.post('/refresh', refreshAccessToken);
router.post('/logout', logoutAdmin);
router.get('/me', protectAdmin, getProfile);
router.get('/stats', protectAdmin, getDashboardStats);

module.exports = router;
