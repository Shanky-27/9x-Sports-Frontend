
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  getMyOrders,
  getOrderTracking,
} from "@/src/app/my-orders/order";
import "@/src/app/globals.css";
import Image from "next/image";
type TrackingEvent = {
  status?: string;
  code?: string;
  remark?: string;
  timestamp?: string;
  location?: string;
  courierPerson?: string;
};

type Order = {
  id: string;
  awb?: string;
  order_reference?: string;
  status?: string;
  created_at?: string;
  invoice_value?: number;
  carrier?: string;
  customer_name?: string;
  address_line1?: string;
  address_line2?: string;
  address_line3?: string;
  city?: string;
  state?: string;
  pincode?: string;
};

type Tracking = {
  awbNo?: string;
  aipexNo?: string;
  carrier?: string;
  mode?: string;
  current_status?: string;
  current_statusCode?: string;
  lastUpdatedStatus?: string;
  events?: TrackingEvent[];
};

function formatDate(value?: string) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
  });
}

function formatTime(value?: string) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function normalize(value?: string) {
  return (value || "")
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .trim();
}

function getStep(status?: string) {
  const value = normalize(status);

  if (
    value.includes("deliver") &&
    !value.includes("out for delivery")
  ) return 3;

  if (
    value.includes("transit") ||
    value.includes("out for delivery") ||
    value.includes("arrived") ||
    value.includes("picked") ||
    value.includes("shipped")
  ) return 2;

  if (
    value.includes("cancel") ||
    value.includes("fail") ||
    value.includes("rto") ||
    value.includes("exception")
  ) return 0;

  return 1;
}

export default function TrackOrderPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selected, setSelected] = useState<Order | null>(null);
  const [tracking, setTracking] = useState<Tracking | null>(null);

  const [awbInput, setAwbInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastChecked, setLastChecked] = useState("");

  useEffect(() => {
    let active = true;

    async function loadOrders() {
      try {
        const result = await getMyOrders();

        if (!active) return;

        const list = Array.isArray(result) ? result : [];
        setOrders(list);

        const first = list.find((item: Order) => item.awb);

        if (first) {
          setSelected(first);
          setAwbInput(first.awb || "");
        }
      } catch (err: any) {
        if (active) {
          setError(err?.message || "Unable to load your orders.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadOrders();

    return () => {
      active = false;
    };
  }, []);

  async function searchTracking(value: string) {
    const awb = value.trim();

    if (!awb) {
      setError("Please enter a tracking number.");
      return;
    }

    setTrackingLoading(true);
    setError("");
    setTracking(null);

    try {
      const result = await getOrderTracking(awb);

      setTracking(result);
      setLastChecked(new Date().toISOString());

      const matchingOrder = orders.find(
        (item) => item.awb?.toLowerCase() === awb.toLowerCase()
      );

      setSelected(matchingOrder || null);
      setAwbInput(awb);
    } catch (err: any) {
      setError(err?.message || "Unable to fetch tracking details.");
    } finally {
      setTrackingLoading(false);
    }
  }

  const events = useMemo(() => {
    return [...(tracking?.events || [])].sort((a, b) => {
      return (
        new Date(b.timestamp || 0).getTime() -
        new Date(a.timestamp || 0).getTime()
      );
    });
  }, [tracking]);

  const status = tracking?.current_status || selected?.status || "Processing";
  const step = getStep(status);

  const deliveryAddress = [
    selected?.address_line1,
    selected?.address_line2,
    selected?.address_line3,
    selected?.city,
    selected?.state,
    selected?.pincode,
  ].filter(Boolean).join(", ");

  return (
    <main className="nx-track-page">

      <aside className="nx-track-sidebar">
        <Link href="/" className="nx-track-brand">
  <Image
    src="/ll.png"
    alt="NXSportsGear"
    width={150}
    height={100}
    className="nx-track-logo"
    priority
  />
</Link>

        <div className="nx-sidebar-heading">
          MY SHIPMENTS
        </div>

        {loading ? (
          <p className="nx-muted">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="nx-muted">No orders found.</p>
        ) : (
          orders.map((order) => (
            <button
              key={order.id}
              className={`nx-shipment-item ${
                selected?.id === order.id ? "active" : ""
              }`}
              onClick={() => {
                setSelected(order);
                setAwbInput(order.awb || "");
                setError("");
                setTracking(null);

                if (order.awb) searchTracking(order.awb);
              }}
            >
              <span className="nx-shipment-icon">
                <span>◇</span>
              </span>

              <span className="nx-shipment-info">
                <strong>
                  {order.order_reference || order.id}
                </strong>
                <small>{order.awb || "AWB not assigned"}</small>
                <small>{formatDate(order.created_at)}</small>
              </span>

              <span className="nx-shipment-check">
                ✓
              </span>
            </button>
          ))
        )}

        <Link href="/my-orders" className="nx-all-orders">
          View all orders →
        </Link>
      </aside>

      <section className="nx-track-main">

        <header className="nx-track-top">
          <div>
            <p className="nx-eyebrow">NXSportsGear / ACCOUNT</p>
            <h1>Track Your Order</h1>
            <p>Stay updated on every step of your delivery.</p>
          </div>
        </header>

        <div className="nx-track-search">
          <input
            type="text"
            placeholder="Enter your tracking / AWB number"
            value={awbInput}
            onChange={(e) => setAwbInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") searchTracking(awbInput);
            }}
          />

          <button
            onClick={() => searchTracking(awbInput)}
            disabled={trackingLoading}
            aria-label="Search tracking number"
          >
            {trackingLoading ? "..." : "⌕"}
          </button>
        </div>

        {error && (
          <div className="nx-track-error">{error}</div>
        )}

        {trackingLoading && !tracking && (
          <div className="nx-track-empty">
            Fetching live shipment information...
          </div>
        )}

        {!tracking && !trackingLoading && !error && (
          <div className="nx-track-empty">
            <span>◇</span>
            <h2>Track your shipment</h2>
            <p>Enter your AWB number or select an order to see its journey.</p>
          </div>
        )}

        {tracking && (
          <>
            <div className="nx-tracking-id">
              TRACKING ID:
              <strong>{tracking.awbNo || awbInput}</strong>
              <button
                onClick={() =>
                  navigator.clipboard.writeText(
                    tracking.awbNo || awbInput
                  )
                }
                title="Copy tracking ID"
              >
                ▢
              </button>
            </div>

            <div className="nx-progress">
              {[
                { label: "SHIPPED", number: 1 },
                { label: "IN TRANSIT", number: 2 },
                { label: "DELIVERED", number: 3 },
              ].map((item) => (
                <div
                  key={item.number}
                  className={`nx-progress-step ${
                    step >= item.number ? "completed" : ""
                  }`}
                >
                  <span>{step >= item.number ? "✓" : ""}</span>
                  <strong>{item.label}</strong>
                </div>
              ))}
            </div>

            <div className="nx-tracking-layout">

              <section className="nx-history-card">
                <h2>▤ TRACKING HISTORY</h2>

                {events.length > 0 ? (
                  <div className="nx-timeline">
                    {events.map((event, index) => (
                      <div
                        className="nx-timeline-event"
                        key={`${event.timestamp}-${index}`}
                      >
                        <div className="nx-timeline-time">
                          {formatTime(event.timestamp)}
                        </div>

                        <div className="nx-timeline-marker">
                          <span />
                        </div>

                        <div className="nx-timeline-description">
                          <h3>{event.status || "Shipment update"}</h3>
                          <p>
                            {event.location || event.remark || "Location unavailable"}
                          </p>
                          {event.remark && event.location && (
                            <small>{event.remark}</small>
                          )}
                          {event.courierPerson && (
                            <small>Courier: {event.courierPerson}</small>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="nx-muted">
                    No tracking events reported by the courier yet.
                  </p>
                )}
              </section>

              <aside className="nx-delivery-card">
                <div className="nx-delivery-brand">
  <Image
    src="/ll.png"
    alt="NXSportsGear"
    width={150}
    height={80}
    className="nx-delivery-logo"
  />
</div>
                <p>SHIPMENT STATUS</p>

                <h2 className="nx-delivery-status">{status}</h2>

                {tracking.lastUpdatedStatus && (
                  <p className="nx-delivery-date">
                    Last updated: {formatDate(tracking.lastUpdatedStatus)}
                  </p>
                )}

                <div className="nx-delivery-divider" />

                <div className="nx-delivery-detail">
                  <span>DELIVERY LOCATION</span>
                  <strong>{deliveryAddress || "Not available"}</strong>
                </div>

                <div className="nx-delivery-detail">
                  <span>CARRIER</span>
                  <strong>{tracking.carrier || selected?.carrier || "Not assigned"}</strong>
                </div>

                <div className="nx-delivery-detail">
                  <span>ORDER ID</span>
                  <strong>
                    {selected?.order_reference || selected?.id || "—"}
                  </strong>
                </div>

                <div className="nx-delivery-detail">
                  <span>AWB NUMBER</span>
                  <strong>{tracking.awbNo || awbInput}</strong>
                </div>

                <div className="nx-delivery-updated">
                  {lastChecked
                    ? `Updated at ${formatTime(lastChecked)}`
                    : "Live shipment information"}
                </div>
              </aside>
            </div>
          </>
        )}

        <footer className="nx-track-footer">
          <span>© {new Date().getFullYear()} NXSportsGear</span>
          <span>Need help? Contact our support team.</span>
        </footer>
      </section>
    </main>
  );
}
