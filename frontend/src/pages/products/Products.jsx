import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../api/products";
import ProductImage from "../../components/ProductImage";
import CategoryIcon from "../../components/CategoryIcon";
import { CATEGORY_PLURALS, formatPrice, specTags, stockState } from "../../utils/productText";
import "./Products.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState(null);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c = {};
    for (const p of products) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [products]);

  const visible = category === null ? products : products.filter((p) => p.category === category);
  const featured = [3, 0, 2].map((c) => products.find((p) => p.category === c)).filter(Boolean);

  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero-text">
          <h1>Zgjidh pjesët. Ne kontrollojmë që shkojnë bashkë.</h1>
          <p>
            Socket-i, lloji i RAM-it, madhësia e kutisë dhe fuqia e furnizuesit kontrollohen
            sa herë zgjedh një pjesë, para se ta porositësh kompjuterin.
          </p>
          <div className="home-hero-actions">
            <Link to="/builder" className="btn btn-primary">Fillo ndërtimin</Link>
            <a href="#katalogu" className="btn btn-quiet">Shfleto pjesët</a>
          </div>
        </div>

        <div className="home-stage" aria-hidden="true">
          {featured.map((p, i) => (
            <div key={p.id} className={`home-stage-item home-stage-item-${i}`}>
              <ProductImage product={p} size="lg" />
            </div>
          ))}
        </div>
      </section>

      <section id="katalogu" className="catalog">
        <div className="catalog-head">
          <h2>Katalogu</h2>
          <span className="catalog-count num">{visible.length} produkte</span>
        </div>

        <div className="catalog-filter" role="group" aria-label="Filtro sipas kategorisë">
          <button
            className={`catalog-chip ${category === null ? "active" : ""}`}
            aria-pressed={category === null}
            onClick={() => setCategory(null)}
          >
            Të gjitha <span className="num">{products.length}</span>
          </button>
          {CATEGORY_PLURALS.map((label, i) =>
            counts[i] ? (
              <button
                key={i}
                className={`catalog-chip ${category === i ? "active" : ""}`}
                aria-pressed={category === i}
                onClick={() => setCategory(i)}
              >
                <CategoryIcon category={i} size={18} />
                {label} <span className="num">{counts[i]}</span>
              </button>
            ) : null
          )}
        </div>

        {loading && <p className="catalog-muted">Duke i ngarkuar produktet…</p>}
        {error && <p className="notice notice-error">{error}</p>}
        {!loading && !error && visible.length === 0 && (
          <p className="catalog-muted">S'ka ende produkte në katalog.</p>
        )}

        <div className="catalog-grid">
          {visible.map((p) => {
            const tags = specTags(p);
            const stock = stockState(p.stock);
            return (
              <article key={p.id} className="product-card">
                <ProductImage key={p.imageUrl} product={p} />
                <div className="product-card-body">
                  <div className="product-card-brand">{p.brand}</div>
                  <h3 className="product-card-name">{p.name}</h3>
                  {tags.length > 0 && (
                    <ul className="product-card-specs">
                      {tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  <div className="product-card-foot">
                    <span className="product-card-price num">{formatPrice(p.price)}</span>
                    <span className={`product-card-stock ${stock.tone}`}>{stock.text}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
