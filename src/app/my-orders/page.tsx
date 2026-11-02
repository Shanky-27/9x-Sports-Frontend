"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getMyOrders } from "@/src/app/my-orders/order";
import '@/src/app/globals.css';
import OrderReceiptModal from "./OrderReceiptModal"; // Import the receipt modal

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<any | null>(null);

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredOrders = orders.filter((order) =>
    [
      order.id,
      order.order_reference,
      order.awb,
      order.customer_name,
    ]
      .filter(Boolean)
      .some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
  );

  const money = (value: any) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  if (loading) {
    return <main className="my-orders"><h1>Loading orders...</h1></main>;
  }

  if (error) {
    return <main className="my-orders"><p>{error}</p></main>;
  }

  return (
    <main className="my-orders">
      <header className="my-orders-header">
        <p>YOUR ACCOUNT</p>
        <h1>My Orders</h1>
        <span>{orders.length} orders placed</span>
      </header>

      <input
        className="orders-search"
        type="search"
        placeholder="Search by order ID..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredOrders.length === 0 ? (
        <div className="orders-empty">
          <h2>{orders.length ? "No matching orders" : "No orders yet"}</h2>
          <p>Your previous orders will appear here.</p>
          <Link href="/shop">Continue Shopping</Link>
        </div>
      ) : (
        <div className="orders-list">
          {filteredOrders.map((order) => (
            <article className="my-order-card" key={order.id}>
              <div className="my-order-top">
                <div>
                  <span>ORDER REFERENCE</span>
                  <h2>#{order.order_reference || order.id}</h2>

                  <p>
                    {order.created_at
                      ? new Date(order.created_at).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })
                      : "Date unavailable"}
                  </p>

                  <p>{order.customer_name || "Customer"}</p>
                </div>

                <span className="my-order-status">
                  {order.status || "Processing"}
                </span>
              </div>

              <div className="my-order-info">
                <div>
                  <span>ORDER TOTAL</span>
                  <strong>{money(order.invoice_value)}</strong>
                </div>

                <div>
                  <span>PAYMENT MODE</span>
                  <strong>{order.payment_mode || "—"}</strong>
                </div>

                <div>
                  <span>PAYMENT STATUS</span>
                  <strong>{order.status}</strong>
                </div>

                <div>
                  <span>AWB</span>
                  <strong>{order.awb || "Pending"}</strong>
                </div>

                <div>
                  <span>CARRIER</span>
                  <strong>{order.carrier || "—"}</strong>
                </div>

                <div>
                  <span>SERVICE TYPE</span>
                  <strong>{order.service_type || "—"}</strong>
                </div>
              </div>

              {Array.isArray(order.request_payload?.cart) &&
                order.request_payload.cart.map((item: any) => (
                  <div key={`${item.id}-${item.size}`} className="order-product">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name || "Product"}
                        width={80}
                        height={80}
                        style={{ objectFit: "contain" }}
                      />
                    )}

                    <div>
                      <h3>{item.name}</h3>
                      <p>Size: {item.size || "—"}</p>
                      <p>Quantity: {item.qty ?? 1}</p>
                      <strong>{money(item.price)}</strong>
                    </div>
                  </div>
                ))}

              <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
                <button
                  className="my-order-btn"
                  onClick={() => setSelectedReceiptOrder(order)}
                >
                  Download E-Receipt
                </button>
                <Link href={`/my-orders/${order.id}`} className="my-order-btn">
                  View Order Details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal render */}
      {selectedReceiptOrder && (
        <OrderReceiptModal
          order={selectedReceiptOrder}
          onClose={() => setSelectedReceiptOrder(null)}
        />
      )}
    </main>
  );
}