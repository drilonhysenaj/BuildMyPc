import { apiRequest } from "./client";

export const login = (email, password) =>
  apiRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const register = (fullName, email, password) =>
  apiRequest("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ fullName, email, password }),
  });
  //Është si products.js: dy funksione që thërrasin backend-in, njëri për login dhe tjetri për regjistrim.