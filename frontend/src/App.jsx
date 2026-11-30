import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminRoute from "./components/AdminRoute";
import Products from "./pages/products/Products";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminProducts from "./pages/admin/AdminProducts";
import Builder from "./pages/builder/Builder";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminProducts />
              </AdminRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}