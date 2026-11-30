import { apiRequest } from "./client";

export const createOrder = (build) =>
  apiRequest("/api/orders", {
    method: "POST",
    body: JSON.stringify(build),
  });

export const getMyOrders = () => apiRequest("/api/orders/my");

export const getAllOrders = () => apiRequest("/api/orders");

export const updateOrderStatus = (id, status) =>
  apiRequest(`/api/orders/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  });