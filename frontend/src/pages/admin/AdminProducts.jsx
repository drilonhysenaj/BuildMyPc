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
  "Ftohës CPU",
];

const SPEC_KEYS = ["socket", "memoryType", "memorySlots", "wattage", "formFactor", "lengthMm", "heightMm"];
const NUMBER_FIELDS = ["memorySlots", "wattage", "lengthMm", "heightMm"];

const SPEC_FIELDS = {
  0: [
    { key: "socket", label: "Socket (p.sh. AM5)" },
    { key: "wattage", label: "Konsumi (W)" },
  ],
  1: [
    { key: "socket", label: "Socket (p.sh. AM5)" },
    { key: "memoryType", label: "Lloji i RAM-it (p.sh. DDR5)" },
    { key: "memorySlots", label: "Numri i foleve RAM" },
    { key: "formFactor", label: "Madhësia (ATX / mATX / ITX)" },
  ],
  2: [
    { key: "memoryType", label: "Lloji (p.sh. DDR5)" },
    { key: "memorySlots", label: "Numri i moduleve në paketë" },
  ],
  3: [
    { key: "wattage", label: "Konsumi (W)" },
    { key: "lengthMm", label: "Gjatësia (mm)" },
  ],
  4: [],
  5: [{ key: "wattage", label: "Fuqia që jep (W)" }],
  6: [
    { key: "formFactor", label: "Pllaka më e madhe që pranon (ATX / mATX / ITX)" },
    { key: "lengthMm", label: "Gjatësia max e GPU-së (mm)" },
    { key: "heightMm", label: "Lartësia max e ftohësit (mm)" },
  ],
  7: [
    { key: "socket", label: "Socket-et që mbështet (p.sh. AM4,AM5,LGA1700)" },
    { key: "wattage", label: "Sa watt ftoh (TDP)" },
    { key: "heightMm", label: "Lartësia (mm)" },
  ],
};

const EMPTY_FORM = {
  name: "",
  brand: "",
  category: 0,
  price: "",
  stock: "",
  imageUrl: "",
  socket: "",
  memoryType: "",
  memorySlots: "",
  wattage: "",
  formFactor: "",
  lengthMm: "",
  heightMm: "",
};

function formatSpecs(p) {
  const parts = [
    p.socket,
    p.memoryType,
    p.memorySlots && `${p.memorySlots} fole/module`,
    p.wattage && `${p.wattage} W`,
    p.formFactor,
    p.lengthMm && `L ${p.lengthMm} mm`,
    p.heightMm && `H ${p.heightMm} mm`,
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : "—";
}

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
      socket: product.socket ?? "",
      memoryType: product.memoryType ?? "",
      memorySlots: product.memorySlots ?? "",
      wattage: product.wattage ?? "",
      formFactor: product.formFactor ?? "",
      lengthMm: product.lengthMm ?? "",
      heightMm: product.heightMm ?? "",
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

    const visibleSpecs = SPEC_FIELDS[Number(form.category)].map((f) => f.key);
    const specs = {};
    for (const key of SPEC_KEYS) {
      const raw = visibleSpecs.includes(key) ? String(form[key] ?? "").trim() : "";
      specs[key] = raw === "" ? null : NUMBER_FIELDS.includes(key) ? Number(raw) : raw;
    }

    const payload = {
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: Number(form.category),
      price: Number(form.price),
      stock: Number(form.stock),
      imageUrl: form.imageUrl.trim() || null,
      ...specs,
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

  const specFields = SPEC_FIELDS[Number(form.category)];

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
            <input name="imageUrl" type="text" placeholder="/products/emri.png" value={form.imageUrl} onChange={handleChange} />
          </label>
        </div>

        {specFields.length > 0 && (
          <>
            <h3>Specifikimet teknike</h3>
            <div className="admin-grid">
              {specFields.map((field) => (
                <label key={field.key}>
                  {field.label}
                  <input
                    name={field.key}
                    type={NUMBER_FIELDS.includes(field.key) ? "number" : "text"}
                    min={NUMBER_FIELDS.includes(field.key) ? 1 : undefined}
                    value={form[field.key]}
                    onChange={handleChange}
                  />
                </label>
              ))}
            </div>
          </>
        )}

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
              <th>Kategoria</th>
              <th>Specifikimet</th>
              <th>Çmimi</th>
              <th>Stoku</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>
                  {p.name}
                  <div className="admin-muted">{p.brand}</div>
                </td>
                <td>{CATEGORIES[p.category]}</td>
                <td className="admin-muted">{formatSpecs(p)}</td>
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
