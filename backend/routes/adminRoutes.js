const express = require('express');

const { body } = require('express-validator');

const router = express.Router();

const { protect, adminOnly } = require('../middleware/authMiddleware');

const { adminLogin, getAdminProfile } = require('../controllers/adminController');

router.post(
  '/login',
  [
    body('email').trim().notEmpty().withMessage('Email is required'),
    body('password').trim().notEmpty().withMessage('Password is required'),
  ],
  adminLogin
);

router.get('/profile', protect, adminOnly, getAdminProfile);

module.exports = router;
