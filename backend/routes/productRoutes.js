const express = require('express');

const router = express.Router();

const { protect, adminOnly } = require('../middleware/authMiddleware');

const {
  getProducts,
  getProductsByCategory,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

router.get('/', getProducts);

router.get('/category/:categoryId', getProductsByCategory);

router.get('/:id', getProduct);

router.post('/', protect, adminOnly, createProduct);

router.put('/:id', protect, adminOnly, updateProduct);

router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;
