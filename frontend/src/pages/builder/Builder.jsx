import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProducts } from "../../api/products";
import { checkBuild, checkOptions } from "../../api/builds";
import { createOrder } from "../../api/orders";
import { useAuth } from "../../context/AuthContext";
import ProductImage from "../../components/ProductImage";
import { CATEGORY_LABELS, formatPrice, specTags, stockState } from "../../utils/productText";
import "./Builder.css";

const SLOTS = [
  { key: "cpuId", category: 0, title: "Zgjidh procesorin" },
  { key: "motherboardId", category: 1, title: "Zgjidh pllakën amë" },
  { key: "ramId", category: 2, title: "Zgjidh RAM-in" },
  { key: "gpuId", category: 3, title: "Zgjidh kartën grafike" },
  { key: "storageId", category: 4, title: "Zgjidh ruajtjen" },
  { key: "powerSupplyId", category: 5, title: "Zgjidh furnizuesin" },
  { key: "caseId", category: 6, title: "Zgjidh kutinë" },
  { key: "coolerId", category: 7, title: "Zgjidh ftohësin" },
];

const EMPTY_BUILD = Object.fromEntries(SLOTS.map((s) => [s.key, null]));

// Si shfaqet përputhshmëria e çdo produkti te lista
const FIT = {
  Compatible: { tone: "ok", label: "Shkon", order: 0 },
  Warning: { tone: "warn", label: "Shkon, me paralajmërim", order: 1 },
  Incompatible: { tone: "bad", label: "S'shkon", order: 2 },
};

export default function Builder() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [build, setBuild] = useState(EMPTY_BUILD);
  const [activeKey, setActiveKey] = useState("cpuId");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [ordering, setOrdering] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [fits, setFits] = useState({});

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message));
  }, []);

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

  const activeCategory = SLOTS.find((s) => s.key === activeKey).category;
  const hasOtherParts = SLOTS.some((s) => s.key !== activeKey && build[s.key] != null);

  // Sa herë ndryshon build-i ose kategoria e hapur: pyet serverin cilat produkte përputhen
  useEffect(() => {
    if (!hasOtherParts) {
      setFits({});
      return;
    }
    let ignore = false;
    checkOptions(build, activeCategory)
      .then((data) => {
        if (!ignore) setFits(Object.fromEntries(data.map((o) => [o.productId, o])));
      })
      .catch(() => {
        if (!ignore) setFits({});
      });
    return () => {
      ignore = true;
    };
  }, [build, activeCategory, hasOtherParts]);

  const byCategory = useMemo(() => {
    const groups = {};
    for (const p of products) (groups[p.category] ??= []).push(p);
    return groups;
  }, [products]);

  const activeSlot = SLOTS.find((s) => s.key === activeKey);
  const fitOf = (product) => FIT[fits[product.id]?.status];
  // Ato që shkojnë dalin të parat, pastaj me paralajmërim, në fund ato që s'shkojnë
  const options = [...(byCategory[activeSlot.category] ?? [])].sort(
    (a, b) => (fitOf(a)?.order ?? 0) - (fitOf(b)?.order ?? 0)
  );
  const chosenCount = SLOTS.filter((s) => build[s.key] != null).length;
  const productById = (id) => products.find((p) => p.id === id);

  function selectProduct(slot, product) {
    const isSame = build[slot.key] === product.id;
    const next = { ...build, [slot.key]: isSame ? null : product.id };
    setBuild(next);
    setOrderError("");
    if (!isSame) {
      const nextEmpty = SLOTS.find((s) => next[s.key] == null);
      if (nextEmpty) setActiveKey(nextEmpty.key);
    }
  }

  function resetBuild() {
    setBuild(EMPTY_BUILD);
    setActiveKey("cpuId");
    setOrderError("");
  }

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

  const problems = (result?.issues ?? []).filter((i) => !i.message.startsWith("Ende s'ke zgjedhur"));
  const traceState = !result || chosenCount === 0 ? "" : !result.isCompatible ? "bad" : result.isComplete ? "ok" : "";

  let statusText = "Zgjidh pjesën e parë për të filluar.";
  let statusTone = "idle";
  if (result && chosenCount > 0) {
    if (!result.isCompatible) {
      statusText = "Disa pjesë s'shkojnë bashkë.";
      statusTone = "bad";
    } else if (!result.isComplete) {
      statusText = `Deri tash përputhen. Mungojnë ${8 - chosenCount} pjesë.`;
      statusTone = "partial";
    } else {
      statusText = "Të gjitha pjesët përputhen.";
      statusTone = "ok";
    }
  }

  const ready = result?.isCompatible && result?.isComplete;

  return (
    <div className="bench">
      <header className="bench-head">
        <h1>Ndërto kompjuterin</h1>
        <p>Zgjidh një pjesë për çdo vend. Pas çdo zgjedhjeje kontrollojmë a shkojnë bashkë.</p>
      </header>

      {error && <p className="notice notice-error">{error}</p>}

      <div className="bench-layout">
        <aside className="bench-side">
          <div className="bench-side-head">
            <h2>Pjesët e tua</h2>
            <span className="num">{chosenCount} nga 8</span>
          </div>

          <ul className={`bench-slots ${traceState}`}>
            {SLOTS.map((slot) => {
              const chosen = productById(build[slot.key]);
              return (
                <li key={slot.key}>
                  <button
                    className={`bench-slot ${slot.key === activeKey ? "active" : ""}`}
                    aria-current={slot.key === activeKey}
                    onClick={() => setActiveKey(slot.key)}
                  >
                    <span className={`bench-node ${chosen ? "on" : ""}`} />
                    <ProductImage
                      key={chosen?.id ?? `empty-${slot.category}`}
                      product={chosen ?? { category: slot.category }}
                      size="sm"
                    />
                    <span className="bench-slot-text">
                      <span className="bench-slot-cat">{CATEGORY_LABELS[slot.category]}</span>
                      {chosen ? (
                        <>
                          <span className="bench-slot-name">{chosen.name}</span>
                          <span className="bench-slot-price num">{formatPrice(chosen.price)}</span>
                        </>
                      ) : (
                        <span className="bench-slot-empty">Pa zgjedhur</span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="bench-summary">
            <div className="bench-total">
              <span>Totali</span>
              <strong className="num">{formatPrice(result?.totalPrice ?? 0)}</strong>
            </div>
            <div className="bench-row">
              <span>Konsumi i vlerësuar</span>
              <span className="num">{result?.estimatedWattage ?? 0} W</span>
            </div>

            <p className={`bench-status ${statusTone}`}>{statusText}</p>

            {problems.length > 0 && (
              <ul className="bench-issues">
                {problems.map((issue, i) => (
                  <li key={i} className={issue.severity === "Error" ? "error" : "warning"}>
                    {issue.message}
                  </li>
                ))}
              </ul>
            )}

            {ready &&
              (user ? (
                <button className="btn btn-primary bench-order" onClick={handleOrder} disabled={ordering}>
                  {ordering ? "Duke e dërguar porosinë…" : "Porosit kompjuterin"}
                </button>
              ) : (
                <p className="bench-hint">
                  <Link to="/login">Kyçu</Link> për ta porositur këtë kompjuter.
                </p>
              ))}

            {orderError && <p className="notice notice-error">{orderError}</p>}

            {chosenCount > 0 && (
              <button className="btn btn-quiet" onClick={resetBuild}>
                Fillo nga e para
              </button>
            )}
          </div>
        </aside>

        <section className="bench-picker">
          <div className="bench-picker-head">
            <h2>{activeSlot.title}</h2>
            {build[activeKey] != null && (
              <button
                className="btn btn-quiet"
                onClick={() => selectProduct(activeSlot, productById(build[activeKey]))}
              >
                Hiq zgjedhjen
              </button>
            )}
          </div>

          {options.length === 0 && <p className="bench-muted">S'ka ende produkte në këtë kategori.</p>}

          <div className="bench-options">
            {options.map((p) => {
              const selected = build[activeKey] === p.id;
              const stock = stockState(p.stock);
              const tags = specTags(p);
              const fit = fitOf(p);
              const reasons = fits[p.id]?.reasons ?? [];
              return (
                <button
                  key={p.id}
                  className={`pick-card ${selected ? "selected" : ""} ${fit ? `fit-${fit.tone}` : ""}`}
                  aria-pressed={selected}
                  disabled={p.stock <= 0 && !selected}
                  onClick={() => selectProduct(activeSlot, p)}
                >
                  <ProductImage key={p.imageUrl} product={p} />
                  {fit && (
                    <span className={`pick-fit ${fit.tone}`} title={reasons.join(" ")}>
                      {fit.label}
                    </span>
                  )}
                  <span className="pick-brand">{p.brand}</span>
                  <span className="pick-name">{p.name}</span>
                  {tags.length > 0 && (
                    <span className="pick-specs">
                      {tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </span>
                  )}
                  {fit && fit.tone !== "ok" && reasons.length > 0 && (
                    <span className={`pick-fit-reason ${fit.tone}`}>{reasons[0]}</span>
                  )}
                  <span className="pick-foot">
                    <span className="pick-price num">{formatPrice(p.price)}</span>
                    {selected ? (
                      <span className="pick-chosen">E zgjedhur</span>
                    ) : (
                      <span className={`pick-stock ${stock.tone}`}>{stock.text}</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}