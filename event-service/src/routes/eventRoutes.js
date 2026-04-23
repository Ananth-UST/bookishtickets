const express = require('express');
const { getEvents, getEventById, createEvent, reserveSeats } = require('../controllers/eventController');

const router = express.Router();

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/', createEvent);

// Internal route for Booking Service
router.post('/:id/reserve', reserveSeats);

module.exports = router;
