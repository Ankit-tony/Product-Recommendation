const Product = require("../models/product.model");

const createProduct = async ({ name, category, price }) => {
  const product = await Product.create({
    name,
    category,
    price,
  });

  return product;
};

const getAllProducts = async () => {
  return Product.find({ isActive: true }).sort({ createdAt: -1 });
};

const getProductById = async (productId) => {
  const product = await Product.findOne({
    _id: productId,
    isActive: true,
  });

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

const getProductsByCategory = async (category) => {
  return Product.find({
    category,
    isActive: true,
  }).sort({ createdAt: -1 });
};

const updateProduct = async (productId, updateData) => {
  const product = await Product.findByIdAndUpdate(
    productId,
    updateData,
    { new: true }
  );

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  getProductsByCategory,
  updateProduct,
};
