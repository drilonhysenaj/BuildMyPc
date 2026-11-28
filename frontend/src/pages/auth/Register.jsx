import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Auth.css";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(fullName, email, password);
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
        <h1>Regjistrohu</h1>

        {error && <p className="auth-error">{error}</p>}

        <label>
          Emri i plotë
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} required minLength={2} />
        </label>

        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <label>
          Fjalëkalimi
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Duke u regjistruar..." : "Regjistrohu"}
        </button>

        <p className="auth-switch">
          Ke llogari? <Link to="/login">Kyçu</Link>
        </p>
      </form>
    </div>
  );
}
//njësoj si Login-i, por ka edhe fushën Emri i plotë, dhe 
//kërkon fjalëkalim të paktën 8 shkronja, sipas rregullave të backend-it.
