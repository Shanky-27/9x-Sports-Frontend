
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import {
  getOrderDetails,
  getOrderTracking,
} from "@/src/app/my-orders/order";

import "@/src/app/globals.css";

type TrackingEvent = {
  status?: string;
  code?: string;
  remark?: string;
  timestamp?: string;
  location?: string;
  courierPerson?: string;
};

type TrackingData = {
  success?: number | boolean;
  message?: string;
  awbNo?: string;
  aipexNo?: string;
  carrier?: string;
  mode?: string;
  current_status?: string;
  current_statusCode?: string;
  lastUpdatedStatus?: string;
  events?: TrackingEvent[];
  [key: string]: any;
};

const REFRESH_INTERVAL = 30_000;

function formatDate(value?: string) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function normalizeStatus(value?: string) {
  return (value || "")
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function statusColor(status?: string) {
  const value = normalizeStatus(status);

  if (value.includes("deliver")) {
    return "#15803d";
  }

  if (
    value.includes("transit") ||
    value.includes("picked") ||
    value.includes("out for delivery")
  ) {
    return "#1d4ed8";
  }

  if (
    value.includes("cancel") ||
    value.includes("fail") ||
    value.includes("exception") ||
    value.includes("rto")
  ) {
    return "#b91c1c";
  }

  return "#92400e";
}

export default function OrderDetailsPage() {
  const params = useParams();
  const id = String(params.id);

  const [order, setOrder] = useState<any>(null);
  const [tracking, setTracking] = useState<TrackingData | null>(null);

  const [loading, setLoading] = useState(true);
  const [trackingLoading, setTrackingLoading] = useState(false);

  const [error, setError] = useState("");
  const [trackingError, setTrackingError] = useState("");
  const [lastChecked, setLastChecked] = useState("");

  // Load order details
  useEffect(() => {
    let cancelled = false;

    async function loadOrder() {
      setLoading(true);
      setError("");
      setOrder(null);
      setTracking(null);
      setTrackingError("");
      setLastChecked("");

      try {
        const data = await getOrderDetails(id);

        if (cancelled) return;

        if (!data) {
          setOrder(null);
          return;
        }

        setOrder(data);
      } catch (err: any) {
        if (!cancelled) {
          setError(err?.message || "Failed to load order.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadOrder();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // Fetch tracking immediately and refresh every 30 seconds
  useEffect(() => {
    const awb = String(order?.awb || "").trim();

    if (!awb) {
      setTracking(null);
      setTrackingLoading(false);
      return;
    }

    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let firstRequest = true;

    async function refreshTracking() {
      if (cancelled) return;

      if (firstRequest) {
        setTrackingLoading(true);
      }

      try {
        const result = await getOrderTracking(awb);

        if (cancelled) return;

        setTracking(result);
        setTrackingError("");
        setLastChecked(new Date().toISOString());
      } catch (err: any) {
        if (!cancelled) {
          setTrackingError(
            err?.message || "Unable to fetch live tracking."
          );
        }
      } finally {
        if (!cancelled) {
          firstRequest = false;
          setTrackingLoading(false);

          // Schedule next request only after the current request finishes
          timeout = setTimeout(
            refreshTracking,
            REFRESH_INTERVAL
          );
        }
      }
    }

    refreshTracking();

    return () => {
      cancelled = true;

      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [order?.awb]);

  const money = (value: any) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  if (loading) {
    return (
      <main className="my-orders">
        <h2>Loading order...</h2>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="my-orders">
        <Link href="/my-orders" className="back-orders">
          ← Back to My Orders
        </Link>
        <p>{error || "Order not found."}</p>
      </main>
    );
  }

  const address = [
    order.address_line1,
    order.address_line2,
    order.address_line3,
    order.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  const products = Array.isArray(order.request_payload?.cart)
    ? order.request_payload.cart
    : [];

  const events = Array.isArray(tracking?.events)
    ? [...tracking.events].sort((a, b) => {
        const timeA = a.timestamp
          ? new Date(a.timestamp).getTime()
          : 0;
        const timeB = b.timestamp
          ? new Date(b.timestamp).getTime()
          : 0;

        return timeA - timeB;
      })
    : [];

  const currentStatus =
    tracking?.current_status || "Awaiting tracking update";

  return (
    <main className="my-orders">
     <div className="order-details-container">

      <Link href="/my-orders" className="back-orders">
        ← Back to My Orders
      </Link>

      <header className="my-orders-header">
        <p>ORDER DETAILS</p>
        <h1>#{order.order_reference || order.id}</h1>
        <span>{formatDate(order.created_at)}</span>
      </header>

      {/* Order Information */}
      <section className="order-details-card">
        <h2>Order Information</h2>

        <div className="detail-row">
          <span>Order Reference</span>
          <strong>{order.order_reference || "—"}</strong>
        </div>

        <div className="detail-row">
          <span>Order Status</span>
          <strong>{order.status || "Processing"}</strong>
        </div>

        <div className="detail-row">
          <span>Total Amount</span>
          <strong>{money(order.invoice_value)}</strong>
        </div>

        <div className="detail-row">
          <span>Payment Mode</span>
          <strong>{order.payment_mode || "—"}</strong>
        </div>

        <div className="detail-row">
          <span>Payment Status</span>
          <strong>{order.payment_status || "—"}</strong>
        </div>
      </section>

      {/* Customer Details */}
      <section className="order-details-card">
        <h2>Customer Details</h2>

        <div className="detail-row">
          <span>Name</span>
          <strong>{order.customer_name || "—"}</strong>
        </div>

        <div className="detail-row">
          <span>Email</span>
          <strong>{order.customer_email || "—"}</strong>
        </div>

        <div className="detail-row">
          <span>Mobile</span>
          <strong>{order.customer_mobile || "—"}</strong>
        </div>

        <div className="detail-row">
          <span>Delivery Address</span>
          <strong>{address || "—"}</strong>
        </div>
      </section>

      {/* Product Details */}
      <section className="order-details-card">
        <h2>Product Details</h2>

        {products.length > 0 ? (
          products.map((item: any, index: number) => (
            <div
              key={`${item.id ?? item.name ?? "product"}-${index}`}
              className="order-product"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name || "Product"}
                  width={90}
                  height={90}
                  style={{ objectFit: "contain" }}
                />
              )}

              <div>
                <h3>{item.name || "Product"}</h3>
                <p>Size: {item.size || "—"}</p>
                <p>Quantity: {item.qty ?? 1}</p>
                <strong>{money(item.price)}</strong>
              </div>
            </div>
          ))
        ) : (
          <p>No product details available.</p>
        )}
      </section>

      {/* Shipment Details */}
      <section className="order-details-card">
        <h2>Shipment Details</h2>

        <div className="detail-row">
          <span>Carrier</span>
          <strong>
            {tracking?.carrier || order.carrier || "Not assigned"}
          </strong>
        </div>

        <div className="detail-row">
          <span>Service Type</span>
          <strong>
            {tracking?.mode || order.service_type || "—"}
          </strong>
        </div>

        <div className="detail-row">
          <span>AWB Number</span>
          <strong>
            {tracking?.awbNo || order.awb || "Not available yet"}
          </strong>
        </div>

        <div className="detail-row">
          <span>AIPEX Number</span>
          <strong>{order.aipex_no || tracking?.aipexNo || "—"}</strong>
        </div>
      </section>

      {/* Live Tracking Timeline */}
      <section className="order-details-card live-tracking">
        <div className="tracking-heading">
          <div>
            <h2>Live Shipment Tracking</h2>
            <p>AWB: {tracking?.awbNo || order.awb || "Not assigned"}</p>
          </div>

      
        </div>

        {!order.awb ? (
          <p>Tracking will be available once an AWB is assigned.</p>
        ) : trackingLoading && !tracking ? (
          <p>Fetching shipment tracking information...</p>
        ) : trackingError && !tracking ? (
          <div className="tracking-error">
            <p>{trackingError}</p>
            <button
              type="button"
              onClick={() => {
                setTracking(null);
                setTrackingError("");
                setTrackingLoading(true);
                // The AWB effect runs when its dependency changes.
                // Reload this page to retry if the request failed.
                window.location.reload();
              }}
            >
              Retry tracking
            </button>
          </div>
        ) : (
          <>
            <div className="tracking-current">
              <span className="tracking-label">CURRENT SHIPMENT STATUS</span>

              <h3 style={{ color: statusColor(currentStatus) }}>
                {currentStatus}
              </h3>

              {tracking?.current_statusCode && (
                <p>Status Code: {tracking.current_statusCode}</p>
              )}

              {tracking?.lastUpdatedStatus && (
                <p>
                  Courier last update:{" "}
                  {formatDate(tracking.lastUpdatedStatus)}
                </p>
              )}
            </div>

            {trackingError && (
              <p className="tracking-warning">
                Latest refresh failed: {trackingError}. Showing the last
                successfully received tracking data.
              </p>
            )}

            {events.length > 0 ? (
              <div className="tracking-timeline">
                {events.map((event, index) => (
                  <div
                    className="tracking-event"
                    key={`${event.timestamp || "event"}-${event.code || ""}-${index}`}
                  >
                    <div className="timeline-marker">
                      <span />
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-event-heading">
                        <h4>{event.status || "Shipment update"}</h4>

                        {event.code && (
                          <span className="tracking-code">
                            {event.code}
                          </span>
                        )}
                      </div>

                      <p className="timeline-date">
                        {formatDate(event.timestamp)}
                      </p>

                      {event.remark && (
                        <p className="timeline-remark">
                          {event.remark}
                        </p>
                      )}

                      {event.location && (
                        <p className="timeline-location">
                          <span aria-hidden="true">📍</span>{" "}
                          {event.location}
                        </p>
                      )}

                      {event.courierPerson && (
                        <p className="timeline-courier">
                          Courier: {event.courierPerson}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No tracking events have been reported by the courier yet.</p>
            )}

          </>
        )}
      </section>
      </div>
    </main>
  );
}