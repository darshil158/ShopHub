const express = require('express');

const { body } = require('express-validator');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const { register, login, getProfile } = require('../controllers/authController');

router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').trim().isEmail().withMessage('Please provide a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  register
);

router.post(
  '/login',
  [
    body('email').trim().notEmpty().withMessage('Email is required'),
    body('password').trim().notEmpty().withMessage('Password is required'),
  ],
  login
);

router.get('/profile', protect, getProfile);

module.exports = router;
