const express = require('express');
const router = express.Router();
const { getEvents, createEvent, deleteEvent } = require('../controllers/eventController');
const protectAdmin = require('../middleware/auth');

router.get('/', getEvents);
router.post('/', protectAdmin, createEvent);
router.delete('/:id', protectAdmin, deleteEvent);

module.exports = router;
