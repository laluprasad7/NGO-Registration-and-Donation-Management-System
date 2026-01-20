const express = require('express');
const { getDashboardStats, getAllUsers, getAllDonations } = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const router = express.Router();

// protect all admin routes
router.use(authMiddleware);
router.use(adminMiddleware);

router.get('/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.get('/donations', getAllDonations);

module.exports = router;
