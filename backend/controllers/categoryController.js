const Category = require('../models/Category');

const Product = require('../models/Product');

const { asyncHandler } = require('../utils');

const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ status: 'active' }).sort({ name: 1 });

  res.status(200).json({
    success: true,
    count: categories.length,
    data: categories,
  });
});

const getCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category || category.status === 'inactive') {
    return res.status(404).json({
      success: false,
      message: 'Category not found',
    });
  }

  res.status(200).json({
    success: true,
    data: category,
  });
});

const createCategory = asyncHandler(async (req, res) => {
  const { name, description, image, status } = req.body;

  const trimmedName = name ? name.trim() : '';
  if (!trimmedName) {
    return res.status(400).json({
      success: false,
      message: 'Category name is required',
    });
  }

  const escapedName = trimmedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const existingCategory = await Category.findOne({
    name: { $regex: new RegExp(`^${escapedName}$`, 'i') },
  });

  if (existingCategory) {
    return res.status(409).json({
      success: false,
      message: 'Category with this name already exists',
    });
  }

  const category = await Category.create({
    name: trimmedName,
    description,
    image,
    status,
  });

  res.status(201).json({
    success: true,
    data: category,
  });
});

const updateCategory = asyncHandler(async (req, res) => {
  const { name, description, image, status } = req.body;

  const category = await Category.findById(req.params.id);

  if (!category) {
    return res.status(404).json({
      success: false,
      message: 'Category not found',
    });
  }

  if (name !== undefined) {
    const trimmedName = name.trim();
    if (!trimmedName) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required',
      });
    }

    if (trimmedName.toLowerCase() !== category.name.toLowerCase()) {
      const escapedName = trimmedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const duplicate = await Category.findOne({
        name: { $regex: new RegExp(`^${escapedName}$`, 'i') },
        _id: { $ne: category._id },
      });

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: 'Category with this name already exists',
        });
      }
    }

    category.name = trimmedName;
  }

  if (description !== undefined) category.description = description;
  if (image !== undefined) category.image = image;
  if (status !== undefined) category.status = status;

  const updatedCategory = await category.save();

  res.status(200).json({
    success: true,
    data: updatedCategory,
  });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return res.status(404).json({
      success: false,
      message: 'Category not found',
    });
  }

  const productCount = await Product.countDocuments({ category: category._id });

  if (productCount > 0) {
    return res.status(400).json({
      success: false,
      message: 'Cannot delete category with existing products',
    });
  }

  await Category.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Category deleted successfully',
  });
});

module.exports = {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
};
