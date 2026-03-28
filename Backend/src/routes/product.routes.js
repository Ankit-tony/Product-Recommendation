const express = require("express");
const router = express.Router();

const productController = require("../controllers/product.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Public routes
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.get("/category/:category", productController.getProductsByCategory);

// Protected routes (admin only)
router.post(
  "/",
  authMiddleware.verifyToken,
  authMiddleware.requireAdmin,
  productController.createProduct
);
// UPDATE product (admin only)
router.put(
  "/:id",
  authMiddleware.verifyToken,
  authMiddleware.requireAdmin,
  productController.updateProduct
);


module.exports = router;
