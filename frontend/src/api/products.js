import { apiRequest } from "./client";

export const getProducts = () => apiRequest("/api/products");

export const createProduct = (product) =>
  apiRequest("/api/products", {
    method: "POST",
    body: JSON.stringify(product),
  });

export const updateProduct = (id, product) =>
  apiRequest(`/api/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(product),
  });

export const deactivateProduct = (id) =>
  apiRequest(`/api/products/${id}`, { method: "DELETE" });