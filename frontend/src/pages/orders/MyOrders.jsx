import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../../api/orders";
import "./Orders.css";

export const STATUS_LABELS = {
  Pending: "Në pritje",
  Confirmed: "Konfirmuar",
  Shipped: "Dërguar",
  Cancelled: "Anuluar",
};

export const CATEGORY_LABELS = [
  "Procesor",
  "Pllakë amë",
  "RAM",
  "Kartë grafike",
  "Ruajtje",
  "Furnizues",
  "Kuti",
  "Ftohës",
];

export function OrderCard({ order, children }) {
  return (
    <div className="order-card">
      <div className="order-head">
        <div>
          <strong>Porosia #{order.id}</strong>
          <div className="order-muted">
            {new Date(order.createdAt).toLocaleString("sq-AL")}
            {children ? ` · ${order.customerName} (${order.customerEmail})` : ""}
          </div>
        </div>
        <span className={`order-status ${order.status.toLowerCase()}`}>
          {STATUS_LABELS[order.status]}
        </span>
      </div>

      <ul className="order-items">
        {order.items.map((item) => (
          <li key={item.productId}>
            <span className="order-muted">{CATEGORY_LABELS[item.category]}</span>
            <span>{item.productName}</span>
            <span>{Number(item.unitPrice).toFixed(2)} €</span>
          </li>
        ))}
      </ul>

      <div className="order-foot">
        <span>Totali</span>
        <strong>{Number(order.totalPrice).toFixed(2)} €</strong>
      </div>

      {children}
    </div>
  );
}

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="orders-page">
      <h1>Porositë e mia</h1>

      {loading && <p className="order-muted">Duke u ngarkuar...</p>}
      {error && <p className="order-error">{error}</p>}

      {!loading && orders.length === 0 && (
        <p className="order-muted">
          S'ke asnjë porosi ende. <Link to="/builder">Ndërto një PC</Link>.
        </p>
      )}

      <div className="orders-list">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}