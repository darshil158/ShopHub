const Cart = require('../models/Cart');

const Product = require('../models/Product');

const { asyncHandler } = require('../utils');


const calculateCartTotals = (cart) => {
  const validItems = cart.items.filter((item) => item.product);

  const items = validItems.map((item) => {
    const lineTotal = item.product.price * item.quantity;
    return {
      _id: item._id,
      product: item.product,
      quantity: item.quantity,
      lineTotal,
    };
  });

  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    _id: cart._id,
    user: cart.user,
    items,
    total,
    itemCount,
    createdAt: cart.createdAt,
    updatedAt: cart.updatedAt,
  };
};

const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate(
    'items.product',
    'name price image stock status'
  );

  if (!cart) {
    return res.status(200).json({
      success: true,
      data: {
        items: [],
        total: 0,
        itemCount: 0,
      },
    });
  }

  res.status(200).json({
    success: true,
    data: calculateCartTotals(cart),
  });
});

const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId) {
    return res.status(400).json({
      success: false,
      message: 'Product ID is required',
    });
  }

  const qty = quantity === undefined ? 1 : Number(quantity);
  if (!Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({
      success: false,
      message: 'Quantity must be a positive integer',
    });
  }

  const product = await Product.findOne({ _id: productId, status: 'active' });
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found or inactive',
    });
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = new Cart({ user: req.user._id, items: [] });
  }

  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId.toString()
  );

  let totalQuantity = qty;

  if (existingItemIndex > -1) {
    totalQuantity = cart.items[existingItemIndex].quantity + qty;
  }

  if (totalQuantity > product.stock) {
    return res.status(400).json({
      success: false,
      message: `Insufficient stock. Available: ${product.stock}, Requested: ${totalQuantity}`,
    });
  }

  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].quantity = totalQuantity;
  } else {
    cart.items.push({ product: productId, quantity: qty });
  }

  await cart.save();

  await cart.populate('items.product', 'name price image stock status');

  res.status(200).json({
    success: true,
    data: calculateCartTotals(cart),
  });
});

const updateCartItem = asyncHandler(async (req, res) => {
  const { itemId } = req.params;
  const { quantity } = req.body;

  const qty = Number(quantity);
  if (!Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({
      success: false,
      message: 'Quantity must be a positive integer',
    });
  }

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return res.status(404).json({
      success: false,
      message: 'Cart not found',
    });
  }

  const item = cart.items.id(itemId);
  if (!item) {
    return res.status(404).json({
      success: false,
      message: 'Item not found in cart',
    });
  }

  const product = await Product.findOne({ _id: item.product, status: 'active' });
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found or inactive',
    });
  }

  if (qty > product.stock) {
    return res.status(400).json({
      success: false,
      message: `Insufficient stock. Available: ${product.stock}, Requested: ${qty}`,
    });
  }

  item.quantity = qty;
  await cart.save();

  await cart.populate('items.product', 'name price image stock status');

  res.status(200).json({
    success: true,
    data: calculateCartTotals(cart),
  });
});

const removeCartItem = asyncHandler(async (req, res) => {
  const { itemId } = req.params;

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    return res.status(404).json({
      success: false,
      message: 'Cart not found',
    });
  }

  const existingItem = cart.items.id(itemId);
  if (!existingItem) {
    return res.status(404).json({
      success: false,
      message: 'Item not found in cart',
    });
  }

  cart.items = cart.items.filter((item) => item._id.toString() !== itemId);

  await cart.save();

  await cart.populate('items.product', 'name price image stock status');

  res.status(200).json({
    success: true,
    data: calculateCartTotals(cart),
  });
});

const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    cart.items = [];
    await cart.save();
  }

  res.status(200).json({
    success: true,
    data: {
      items: [],
      total: 0,
      itemCount: 0,
    },
  });
});

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
};
