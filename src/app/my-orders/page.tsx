
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getMyOrders } from "@/src/app/my-orders/order";
import "@/src/app/globals.css";
import OrderReceiptModal from "./OrderReceiptModal";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReceiptOrder, setSelectedReceiptOrder] =
    useState<any | null>(null);

  useEffect(() => {
    let active = true;

    getMyOrders()
      .then((data) => {
        if (active) setOrders(data);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load orders.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const money = (value: any) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  const formatDate = (value: string) => {
    if (!value) return "Date unavailable";

    return new Date(value).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatus = (status: string) => {
    const value = String(status || "Processing").toLowerCase();

    if (value.includes("deliver")) return "delivered";
    if (value.includes("cancel") || value.includes("fail")) return "cancelled";
    if (value.includes("transit") || value.includes("ship")) return "shipped";
    if (value.includes("success") || value.includes("paid")) return "success";

    return "processing";
  };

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

  if (loading) {
    return (
      <main className="nx-orders-page">
        <div className="nx-orders-loading">
          <div className="nx-loader" />
          <p>Loading your orders...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="nx-orders-page">
        <div className="nx-orders-empty">
          <h2>Unable to load orders</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="nx-orders-page">
      <div className="nx-orders-container">
        <header className="nx-orders-header">
          <div>
            <p className="nx-eyebrow">YOUR ACCOUNT <span /></p>
            <h1>MY <span>ORDERS</span></h1>
            <p className="nx-orders-count">
              {orders.length} {orders.length === 1 ? "order" : "orders"} placed
            </p>
          </div>
        </header>

        <div className="nx-orders-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search by order ID, reference or AWB..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch("")} aria-label="Clear search">
              ×
            </button>
          )}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="nx-orders-empty">
            <div className="nx-empty-icon">◇</div>
            <h2>
              {orders.length ? "No matching orders" : "No orders yet"}
            </h2>
            <p>
              {orders.length
                ? "Try searching with another order ID or AWB."
                : "Your next great experience starts here."}
            </p>
            <Link href="/shop">EXPLORE COLLECTION</Link>
          </div>
        ) : (
          <div className="nx-orders-list">
            {filteredOrders.map((order) => {
              const products = Array.isArray(order.request_payload?.cart)
                ? order.request_payload.cart
                : [];

              const status = getStatus(order.status);

              return (
                <article className="nx-order-card" key={order.id}>
                  <div className="nx-order-card-header">
                    <div>
                      <span className="nx-card-label">ORDER REFERENCE</span>
                      <h2>#{order.order_reference || order.id}</h2>
                      <p className="nx-order-date">
                        <span>◷</span> {formatDate(order.created_at)}
                      </p>
                      <p className="nx-order-customer">
                        {order.customer_name || "Customer"}
                      </p>
                    </div>

                    <span className={`nx-status ${status}`}>
                      <span className="nx-status-dot" />
                      {order.status || "Processing"}
                    </span>
                  </div>

                  <div className="nx-order-stats">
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
                      <strong>{order.payment_status || order.status || "—"}</strong>
                    </div>
                    <div>
                      <span>AWB NUMBER</span>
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

                  <div className="nx-order-products">
                    {products.length ? (
                      products.map((item: any, index: number) => (
                        <div
                          className="nx-order-product"
                          key={`${item.id || item.name}-${item.size}-${index}`}
                        >
                          <div className="nx-product-image">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.name || "Product"}
                              />
                            ) : (
                              <span>NX</span>
                            )}
                          </div>

                          <div className="nx-product-info">
                            <h3>{item.name || "Product"}</h3>
                            <p>Size: {item.size || "—"}</p>
                            <p>Quantity: {item.qty ?? 1}</p>
                          </div>

                          <strong className="nx-product-price">
                            {money(Number(item.price || 0) * Number(item.qty || 1))}
                          </strong>
                        </div>
                      ))
                    ) : (
                      <p className="nx-no-products">
                        Product details unavailable.
                      </p>
                    )}
                  </div>

                  <div className="nx-order-actions">
                    <button
                      className="nx-receipt-btn"
                      onClick={() => setSelectedReceiptOrder(order)}
                    >
                      <span>↓</span> Download E-Receipt
                    </button>

                    <Link
                      href={`/my-orders/${order.id}`}
                      className="nx-details-btn"
                    >
                      VIEW ORDER DETAILS <span>→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {selectedReceiptOrder && (
        <OrderReceiptModal
          order={selectedReceiptOrder}
          onClose={() => setSelectedReceiptOrder(null)}
        />
      )}
    </main>
  );
}
