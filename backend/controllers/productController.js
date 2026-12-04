const Product = require('../models/Product');

const Category = require('../models/Category');

const { asyncHandler } = require('../utils');

const getProducts = asyncHandler(async (req, res) => {
  const filter = { status: 'active' };

  if (req.query.category) {
    filter.category = req.query.category;
  }

  const products = await Product.find(filter)
    .populate('category', 'name')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
});

const getProductsByCategory = asyncHandler(async (req, res) => {
  const products = await Product.find({
    category: req.params.categoryId,
    status: 'active',
  })
    .populate('category', 'name')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
});

const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category');

  if (!product || product.status === 'inactive') {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});

const createProduct = asyncHandler(async (req, res) => {
  const { name, category, description, price, image, stock, status } = req.body;

  const trimmedName = name ? name.trim() : '';
  if (!trimmedName) {
    return res.status(400).json({
      success: false,
      message: 'Product name is required',
    });
  }

  if (!category) {
    return res.status(400).json({
      success: false,
      message: 'Product category is required',
    });
  }

  if (price === undefined || price === null) {
    return res.status(400).json({
      success: false,
      message: 'Product price is required',
    });
  }

  const categoryExists = await Category.findById(category);
  if (!categoryExists) {
    return res.status(404).json({
      success: false,
      message: 'Category not found',
    });
  }

  const escapedName = trimmedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const existingProduct = await Product.findOne({
    name: { $regex: new RegExp(`^${escapedName}$`, 'i') },
  });

  if (existingProduct) {
    return res.status(409).json({
      success: false,
      message: 'Product with this name already exists',
    });
  }

  const product = await Product.create({
    name: trimmedName,
    category,
    description,
    price,
    image,
    stock,
    status,
  });

  const populatedProduct = await product.populate('category', 'name');

  res.status(201).json({
    success: true,
    data: populatedProduct,
  });
});

const updateProduct = asyncHandler(async (req, res) => {
  const { name, category, description, price, image, stock, status } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  if (category && category.toString() !== product.category.toString()) {
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }
    product.category = category;
  }

  if (name !== undefined) {
    const trimmedName = name.trim();
    if (!trimmedName) {
      return res.status(400).json({
        success: false,
        message: 'Product name is required',
      });
    }

    if (trimmedName.toLowerCase() !== product.name.toLowerCase()) {
      const escapedName = trimmedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const duplicate = await Product.findOne({
        name: { $regex: new RegExp(`^${escapedName}$`, 'i') },
        _id: { $ne: product._id },
      });

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: 'Product with this name already exists',
        });
      }
    }

    product.name = trimmedName;
  }
  if (description !== undefined) product.description = description;
  if (price !== undefined) product.price = price;
  if (image !== undefined) product.image = image;
  if (stock !== undefined) product.stock = stock;
  if (status !== undefined) product.status = status;

  const updatedProduct = await product.save();
  await updatedProduct.populate('category', 'name');

  res.status(200).json({
    success: true,
    data: updatedProduct,
  });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found',
    });
  }

  await Product.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully',
  });
});

module.exports = {
  getProducts,
  getProductsByCategory,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
