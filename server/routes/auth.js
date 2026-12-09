const express = require('express');
const router = express.Router();
const { login, logout, getMe, updatePassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { loginLimiter } = require('../middleware/rateLimiter');

router.post('/login', loginLimiter, login);
router.post('/logout', logout);
router.get('/me', protect, getMe);
router.put('/password', protect, updatePassword);

module.exports = router;
