import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
//Është si Program.cs i frontend-it: e nis aplikacionin dhe e lidh me faqen.
//BrowserRouter, që të punojnë adresat /login dhe /register
//AuthProvider, që çdo faqe ta dijë kush është i kyçur