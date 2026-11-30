import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../../api/products";
import { checkBuild } from "../../api/builds";
import "./Builder.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { createOrder } from "../../api/orders";

const SLOTS = [
  { key: "cpuId", category: 0, label: "Procesor (CPU)" },
  { key: "motherboardId", category: 1, label: "Pllakë amë" },
  { key: "ramId", category: 2, label: "RAM" },
  { key: "gpuId", category: 3, label: "Kartë grafike (GPU)" },
  { key: "storageId", category: 4, label: "Ruajtje (SSD/HDD)" },
  { key: "powerSupplyId", category: 5, label: "Furnizues (PSU)" },
  { key: "caseId", category: 6, label: "Kuti (Case)" },
  { key: "coolerId", category: 7, label: "Ftohës CPU" },
];

const EMPTY_BUILD = Object.fromEntries(SLOTS.map((s) => [s.key, null]));

function formatSpecs(p) {
  return [
    p.socket,
    p.memoryType,
    p.memorySlots && `${p.memorySlots} fole/module`,
    p.wattage && `${p.wattage} W`,
    p.formFactor,
    p.lengthMm && `L ${p.lengthMm} mm`,
    p.heightMm && `H ${p.heightMm} mm`,
  ]
    .filter(Boolean)
    .join(" · ");
}

export default function Builder() {
  const [products, setProducts] = useState([]);
  const [build, setBuild] = useState(EMPTY_BUILD);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
    const { user } = useAuth();
  const navigate = useNavigate();
  const [ordering, setOrdering] = useState(false);
  const [orderError, setOrderError] = useState("");

  async function handleOrder() {
    setOrderError("");
    setOrdering(true);
    try {
      await createOrder(build);
      navigate("/orders");
    } catch (err) {
      setOrderError(err.message);
    } finally {
      setOrdering(false);
    }
  }

  // 1. Merr produktet një herë, kur hapet faqja
  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, []);

  // 2. Sa herë ndryshon zgjedhja, pyet backend-in
  useEffect(() => {
    let ignore = false;
    checkBuild(build)
      .then((data) => {
        if (!ignore) setResult(data);
      })
      .catch((err) => setError(err.message));
    return () => {
      ignore = true;
    };
  }, [build]);

  // 3. Ndaji produktet sipas kategorisë
  const byCategory = useMemo(() => {
    const groups = {};
    for (const p of products) {
      (groups[p.category] ??= []).push(p);
    }
    return groups;
  }, [products]);

  function handleSelect(key, value) {
    setBuild((b) => ({ ...b, [key]: value ? Number(value) : null }));
  }

  return (
    <div className="builder-page">
      <h1>Ndërto kompjuterin tënd</h1>
      {error && <p className="builder-error">{error}</p>}

      <div className="builder-layout">
        <section className="builder-slots">
          {SLOTS.map((slot) => {
            const options = byCategory[slot.category] ?? [];
            const selected = products.find((p) => p.id === build[slot.key]);

            return (
              <div key={slot.key} className="builder-slot">
                <label>
                  {slot.label}
                  <select
                    value={build[slot.key] ?? ""}
                    onChange={(e) => handleSelect(slot.key, e.target.value)}
                  >
                    <option value="">— Zgjidh —</option>
                    {options.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} · {Number(p.price).toFixed(2)} €
                      </option>
                    ))}
                  </select>
                </label>
                {selected && formatSpecs(selected) && (
                  <div className="builder-specs">{formatSpecs(selected)}</div>
                )}
              </div>
            );
          })}

          <button className="builder-reset" onClick={() => setBuild(EMPTY_BUILD)}>
            Fillo nga e para
          </button>
        </section>

        <aside className="builder-summary">
          <h2>Përmbledhja</h2>

          {result && (
            <>
              <div className="builder-total">
                <span>Çmimi total</span>
                <strong>{Number(result.totalPrice).toFixed(2)} €</strong>
              </div>

              <div className="builder-row">
                <span>Konsumi i vlerësuar</span>
                <strong>{result.estimatedWattage} W</strong>
              </div>

              <div className={`builder-status ${result.isCompatible ? "ok" : "bad"}`}>
                {result.isCompatible ? "✔ Pjesët përputhen" : "✖ Ka probleme kompatibiliteti"}
              </div>

              {result.issues.length > 0 && (
                <ul className="builder-issues">
                  {result.issues.map((issue, i) => (
                    <li key={i} className={issue.severity === "Error" ? "error" : "warning"}>
                      {issue.message}
                    </li>
                  ))}
                </ul>
              )}

                            {result.isCompatible && result.isComplete && (
                <>
                  <p className="builder-ready">Konfigurimi është gati për porosi.</p>
                  {user ? (
                    <button className="builder-order" onClick={handleOrder} disabled={ordering}>
                      {ordering ? "Duke porositur..." : "Porosit"}
                    </button>
                  ) : (
                    <p className="builder-hint">
                      <Link to="/login">Kyçu</Link> për të porositur.
                    </p>
                  )}
                </>
              )}

              {orderError && <p className="builder-error">{orderError}</p>}

            </>
          )}
        </aside>
      </div>
    </div>
  );
}