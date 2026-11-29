import { useEffect, useState } from "react";
import {
  getProducts,
  createProduct,
  updateProduct,
  deactivateProduct,
} from "../../api/products";
import "./Admin.css";

const CATEGORIES = [
  "Procesor (CPU)",
  "Pllakë amë",
  "RAM",
  "Kartë grafike (GPU)",
  "Ruajtje (SSD/HDD)",
  "Furnizues (PSU)",
  "Kuti (Case)",
];

const EMPTY_FORM = {
  name: "",
  brand: "",
  category: 0,
  price: "",
  stock: "",
  imageUrl: "",
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadProducts() {
    try {
      setProducts(await getProducts());
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      stock: product.stock,
      imageUrl: product.imageUrl ?? "",
    });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = {
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: Number(form.category),
      price: Number(form.price),
      stock: Number(form.stock),
      imageUrl: form.imageUrl.trim() || null,
      isActive: true,
    };

    try {
      if (editingId) {
        await updateProduct(editingId, payload);
      } else {
        await createProduct(payload);
      }
      resetForm();
      await loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product) {
    if (!window.confirm(`A je i sigurt që do ta fshish "${product.name}"?`)) return;
    setError("");
    try {
      await deactivateProduct(product.id);
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="admin-page">
      <h1>Paneli i Adminit</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Ndrysho produktin" : "Shto produkt të ri"}</h2>

        {error && <p className="admin-error">{error}</p>}

        <div className="admin-grid">
          <label>
            Emri
            <input name="name" value={form.name} onChange={handleChange} required maxLength={200} />
          </label>

          <label>
            Brendi
            <input name="brand" value={form.brand} onChange={handleChange} required maxLength={100} />
          </label>

          <label>
            Kategoria
            <select name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((label, index) => (
                <option key={index} value={index}>{label}</option>
              ))}
            </select>
          </label>

          <label>
            Çmimi (€)
            <input name="price" type="number" step="0.01" min="0.01" value={form.price} onChange={handleChange} required />
          </label>

          <label>
            Stoku
            <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required />
          </label>

          <label>
            URL e fotos (opsionale)
            <input name="imageUrl" type="url" value={form.imageUrl} onChange={handleChange} />
          </label>
        </div>

        <div className="admin-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Duke ruajtur..." : editingId ? "Ruaj ndryshimet" : "Shto produktin"}
          </button>
          {editingId && (
            <button type="button" className="secondary" onClick={resetForm}>
              Anulo
            </button>
          )}
        </div>
      </form>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Emri</th>
              <th>Brendi</th>
              <th>Kategoria</th>
              <th>Çmimi</th>
              <th>Stoku</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.brand}</td>
                <td>{CATEGORIES[p.category]}</td>
                <td>{Number(p.price).toFixed(2)} €</td>
                <td>{p.stock}</td>
                <td className="admin-row-actions">
                  <button className="secondary" onClick={() => startEdit(p)}>Ndrysho</button>
                  <button className="danger" onClick={() => handleDelete(p)}>Fshi</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}