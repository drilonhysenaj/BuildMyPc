import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Auth.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Kyçu</h1>

        {error && <p className="auth-error">{error}</p>}

        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <label>
          Fjalëkalimi
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Duke u kyçur..." : "Kyçu"}
        </button>

        <p className="auth-switch">
          S'ke llogari? <Link to="/register">Regjistrohu</Link>
        </p>
      </form>
    </div>
  );
}
/*Kur klikon "Kyçu", thërret backend-in me email-in dhe fjalëkalimin.
  Sukses: të kthen te faqja kryesore, i kyçur.
  Gabim: shfaq mesazhin e kuq, p.sh. "Email ose fjalëkalim i gabuar."*/