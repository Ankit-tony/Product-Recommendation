import api from "./axios";

// GET all products
export const getAllProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

// GET product by ID
export const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

// CREATE product (admin)
export const createProduct = async (product) => {
  const res = await api.post("/products", product);
  return res.data;
};

// UPDATE product (admin)
export const updateProduct = async (id, product) => {
  const res = await api.put(`/products/${id}`, product);
  return res.data;
};
