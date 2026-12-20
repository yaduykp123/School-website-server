const express = require('express');
const router = express.Router();
const {
  getGallery,
  addGalleryImage,
  deleteGalleryImage,
} = require('../controllers/galleryController');
const protectAdmin = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getGallery);
router.post('/', protectAdmin, upload.single('image'), addGalleryImage);
router.delete('/:id', protectAdmin, deleteGalleryImage);

module.exports = router;
