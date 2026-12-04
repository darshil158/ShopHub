const express = require('express');

const router = express.Router();

const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');

router.get('/', getCategories);

router.get('/:id', getCategory);

router.post('/', protect, adminOnly, createCategory);

router.put('/:id', protect, adminOnly, updateCategory);

router.delete('/:id', protect, adminOnly, deleteCategory);

module.exports = router;
