const express = require('express');
const { getBookings, getBookingById, createBooking } = require('../controllers/bookingController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', getBookings);
router.get('/:id', getBookingById);
router.post('/', createBooking);

module.exports = router;
