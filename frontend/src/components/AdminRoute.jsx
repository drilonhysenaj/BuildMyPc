import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { user, isAdmin } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  return children;
}

//Çka bën: është "roja" i faqes /admin.

//S'je i kyçur? → të dërgon te /login.
//Je i kyçur, por s'je Admin? → të kthen te faqja kryesore.
//Je Admin? → ta shfaq faqen.