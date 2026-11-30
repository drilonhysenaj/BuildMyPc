import { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../../api/orders";
import { OrderCard, STATUS_LABELS } from "../orders/MyOrders";
import "../orders/Orders.css";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadOrders() {
    try {
      setOrders(await getAllOrders());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function handleStatusChange(order, status) {
    if (status === "Cancelled" && !window.confirm(`Ta anulosh porosinë #${order.id}? Stoku do të kthehet.`)) {
      return;
    }
    setError("");
    try {
      const updated = await updateOrderStatus(order.id, status);
      setOrders((list) => list.map((o) => (o.id === updated.id ? updated : o)));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="orders-page">
      <h1>Të gjitha porositë</h1>

      {loading && <p className="order-muted">Duke u ngarkuar...</p>}
      {error && <p className="order-error">{error}</p>}
      {!loading && orders.length === 0 && <p className="order-muted">S'ka asnjë porosi ende.</p>}

      <div className="orders-list">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order}>
            <div className="order-admin-actions">
              <span>Statusi:</span>
              <select
                value={order.status}
                disabled={order.status === "Cancelled"}
                onChange={(e) => handleStatusChange(order, e.target.value)}
              >
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </OrderCard>
        ))}
      </div>
    </div>
  );
}