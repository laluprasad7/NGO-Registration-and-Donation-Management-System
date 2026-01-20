const express = require('express');
const { initiateDonation, verifyDonation, getMyDonations } = require('../controllers/paymentController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/initiate', authMiddleware, initiateDonation);
router.post('/webhook', verifyDonation); // Ideally this should be protected or have secret, but for mock it's public/open
router.get('/my-history', authMiddleware, getMyDonations);

module.exports = router;
