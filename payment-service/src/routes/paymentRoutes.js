const express = require('express');
const { processPayment, getPaymentById } = require('../controllers/paymentController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/', processPayment);
router.get('/:id', getPaymentById);

module.exports = router;
