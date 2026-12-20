const express = require('express');
const router = express.Router();
const { getNews, createNews, deleteNews } = require('../controllers/newsController');
const protectAdmin = require('../middleware/auth');

router.get('/', getNews);
router.post('/', protectAdmin, createNews);
router.delete('/:id', protectAdmin, deleteNews);

module.exports = router;
