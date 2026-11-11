"use client";

import React, { useRef } from "react";

interface OrderReceiptModalProps {
  order: any;
  onClose: () => void;
}

export default function OrderReceiptModal({
  order,
  onClose,
}: OrderReceiptModalProps) {
  const receiptRef = useRef<HTMLDivElement>(null);

  const money = (value: any) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // Order payload
  const payload = order?.request_payload || {};
  const delivery = payload?.delivery || {};
  const taxDetails = payload?.taxDetails || {};
  const costBreakdown = payload?.costBreakdown || {};

  // Customer details
  const customerName =
    order?.customer_name ||
    delivery?.name ||
    "Valued Customer";

  const customerEmail =
    order?.customer_email ||
    delivery?.email ||
    "N/A";

  const customerMobile =
    order?.customer_mobile ||
    delivery?.mobile ||
    "N/A";

  const customerGSTIN =
    order?.customer_gstin ||
    delivery?.gstin ||
    taxDetails?.gst ||
    "Not Registered";

  const shippingAddress = [
    order?.address_line1 || delivery?.address?.line1,
    order?.address_line2 || delivery?.address?.line2,
    order?.address_line3 || delivery?.address?.line3,
  ]
    .filter(Boolean)
    .join(", ");

  const pincode = order?.pincode || delivery?.pincode;

  // Cart
  const cartItems = Array.isArray(payload?.cart)
    ? payload.cart
    : Array.isArray(order?.cart)
      ? order.cart
      : [];

  const defaultGstRate = Number(
    order?.gst_rate ?? payload?.gstRate ?? 0
  );

  // Invoice items
  const items = cartItems.map((item: any, index: number) => {
    const qty = Number(item?.qty ?? 1);
    const rate = Number(item?.price ?? 0);

    const gstRate = Number(
      item?.gst_rate ??
      item?.gstRate ??
      defaultGstRate
    );

    const taxableValue = rate * qty;
    const gstAmount = (taxableValue * gstRate) / 100;

    return {
      sr: index + 1,
      name: item?.name || "Product",
      hsn:"6404",
        // item?.hsn_code ||
        // item?.hsnCode ||
        // taxDetails?.hsnCode ||
        // "—",
      size: item?.size || "—",
      qty,
      rate,
      gstRate,
      taxableValue,
      gstAmount,
      lineTotal: taxableValue + gstAmount,
    };
  });

  // Calculated tax totals
  const calculatedTaxableTotal = items.reduce(
    (sum: number, item: any) =>
      sum + item.taxableValue,
    0
  );

  const calculatedGST = items.reduce(
    (sum: number, item: any) =>
      sum + item.gstAmount,
    0
  );

  // Stored cost breakdown
  const itemsSubtotal = Number(
    costBreakdown.itemsSubtotal ??
    calculatedTaxableTotal
  );

  const discount = Number(
    costBreakdown.discount ?? 0
  );

  const shipping = Number(
    costBreakdown.shipping ?? 0
  );

  const handling = Number(
    costBreakdown.handling ?? 0
  );

  const packaging = Number(
    costBreakdown.packaging ?? 0
  );

  const paymentGateway = Number(
    costBreakdown.paymentGateway ?? 0
  );

  const otherCharges = Array.isArray(
    costBreakdown.otherCharges
  )
    ? costBreakdown.otherCharges
    : [];

  const otherTotal = otherCharges.reduce(
    (sum: number, item: any) =>
      sum + Number(item?.amount || 0),
    0
  );

  const calculatedTotal =
    Math.max(0, itemsSubtotal - discount) +
    shipping +
    handling +
    packaging +
    paymentGateway +
    otherTotal +
    calculatedGST;

  const grandTotal = Number(
    costBreakdown.grandTotal ??
    order?.invoice_value ??
    calculatedTotal
  );

  const amountReceived = Number(
    costBreakdown.amountPaid ?? grandTotal
  );

  const balanceDue = Number(
    costBreakdown.balanceDue ??
    Math.max(0, grandTotal - amountReceived)
  );

  const taxableTotal = Number(
    costBreakdown.taxableTotal ??
    calculatedTaxableTotal
  );

  const totalGST = Number(
    costBreakdown.totalGST ??
    calculatedGST
  );

  // Order date
  const orderDate = order?.created_at
    ? new Date(order.created_at).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      )
    : "N/A";

  // Download PDF
  const handleDownloadPDF = async () => {
    if (!receiptRef.current) return;

    try {
      const html2pdf = (await import("html2pdf.js")).default;

      const element = receiptRef.current;

      await html2pdf()
        .set({
          margin: [8, 8, 8, 8],
          filename: `Invoice_${
            order?.invoice_number ||
            order?.order_reference ||
            order?.id ||
            "order"
          }.pdf`,
          image: {
            type: "jpeg",
            quality: 0.98,
          },
          html2canvas: {
            scale: 2,
            useCORS: true,
            logging: false,
          },
          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait",
          },
        })
        .from(element)
        .save();
    } catch (error) {
      console.error("PDF Download Error:", error);
      alert("Unable to download invoice. Please try again.");
    }
  };

  return (
    <div className="receipt-overlay">
      <div className="receipt-modal">

        <div className="receipt-actions">
          <button
            className="download-btn"
            onClick={handleDownloadPDF}
          >
            Download PDF
          </button>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div
          className="receipt-paper"
          ref={receiptRef}
        >

          <div className="receipt-header-brand">
            <img
              src="https://vhjphwsbneabpsoxyxti.supabase.co/storage/v1/object/public/logos/ll.png"
              alt="NX New Experience Logo"
              className="receipt-logo"
              crossOrigin="anonymous"
            />
          </div>

          <div className="receipt-title-row">
            <div>
              <h1 className="receipt-title">
                TAX INVOICE / E-RECEIPT
              </h1>
            </div>

            <div className="receipt-doc-info">
              <p>
                <strong>Invoice No.:</strong>{" "}
                #{order?.invoice_number ||
                  order?.order_reference ||
                  order?.id}
              </p>

              <p>
                <strong>Invoice Date:</strong> {orderDate}
              </p>
            </div>
          </div>

          {/* Supplier */}
          <div className="receipt-section">
            <div className="receipt-section-header">
              SUPPLIER / SELLER DETAILS
            </div>

            <div className="receipt-grid">
              <div className="grid-label">Legal Name</div>
              <div className="grid-value">
                NX SPORTS GEAR PRIVATE LIMITED
              </div>

              <div className="grid-label">
                Registered Address
              </div>
              <div className="grid-value">
                Floor - 4th, C411, Neptune-Dosti Estate,
                Madhukar T. Vishwasrao Marg, Antop Hill,
                Wadala East, Mumbai - 400037
              </div>

              <div className="grid-label">GSTIN</div>
              <div className="grid-value">
                27AALCN7750Q1ZI
              </div>

              <div className="grid-label">
                State / State Code
              </div>
              <div className="grid-value">
                Maharashtra (27)
              </div>

              <div className="grid-label">
                Email / Phone
              </div>
              <div className="grid-value">
                nxsportsgearofficial@gmail.com / 9326408468
              </div>
            </div>
          </div>

          {/* Order details */}
          <div className="receipt-section">
            <div className="receipt-section-header">
              ORDER & PAYMENT DETAILS
            </div>

            <div className="receipt-two-column-grid">
              <div className="column-pair">
                <span>Order ID</span>
                <strong>
                  #{order?.order_reference || order?.id}
                </strong>
              </div>

              <div className="column-pair">
                <span>Payment Status</span>
                <strong>
                  {order?.payment_status ||
                    order?.status ||
                    "Paid"}
                </strong>
              </div>

              <div className="column-pair">
                <span>Payment Mode</span>
                <strong>
                  {order?.payment_mode || "Online"}
                </strong>
              </div>

              <div className="column-pair">
                <span>AWB / Tracking</span>
                <strong>{order?.awb || "Pending"}</strong>
              </div>

              <div className="column-pair">
                <span>Carrier</span>
                <strong>{order?.carrier || "—"}</strong>
              </div>

              <div className="column-pair">
                <span>Service Type</span>
                <strong>
                  {order?.service_type || "Standard"}
                </strong>
              </div>
            </div>
          </div>

          {/* Customer */}
          <div className="receipt-section">
            <div className="receipt-section-header">
              BILL TO / CUSTOMER DETAILS
            </div>

            <div className="receipt-grid">
              <div className="grid-label">Customer Name</div>
              <div className="grid-value">
                {customerName}
              </div>

              <div className="grid-label">Email Address</div>
              <div className="grid-value">
                {customerEmail}
              </div>

              <div className="grid-label">Mobile Number</div>
              <div className="grid-value">
                {customerMobile}
              </div>

              <div className="grid-label">Customer GSTIN</div>
              <div className="grid-value">
                {customerGSTIN}
              </div>

              <div className="grid-label">
                Shipping Address
              </div>

              <div className="grid-value">
                {shippingAddress || "Address not available"}
                {pincode && `, PIN: ${pincode}`}
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="receipt-section">
            <div className="receipt-section-header">
              ITEMS BREAKDOWN
            </div>

            <table className="receipt-table">
              <thead>
                <tr>
                  <th>Sr.</th>
                  <th style={{ textAlign: "left" }}>
                    Description
                  </th>
                  <th>HSN Code</th>
                  <th>Size</th>
                  <th>Qty</th>
                  <th>Rate ₹</th>
                  <th>GST</th>
                  <th style={{ textAlign: "right" }}>
                    Line Total ₹
                  </th>
                </tr>
              </thead>

              <tbody>
                {items.length > 0 ? (
                  items.map((item: any) => (
                    <tr key={item.sr}>
                      <td style={{ textAlign: "center" }}>
                        {item.sr}
                      </td>

                      <td style={{ textAlign: "left" }}>
                        {item.name}
                      </td>

                      <td style={{ textAlign: "center" }}>
                        {item.hsn}
                      </td>

                      <td style={{ textAlign: "center" }}>
                        {item.size}
                      </td>

                      <td style={{ textAlign: "center" }}>
                        {item.qty}
                      </td>

                      <td style={{ textAlign: "right" }}>
                        {money(item.rate)}
                      </td>

                      <td style={{ textAlign: "center" }}>
                        {item.gstRate}%
                      </td>

                      <td style={{ textAlign: "right" }}>
                        {money(item.lineTotal)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      style={{
                        textAlign: "center",
                        padding: "12px",
                        color: "#666",
                      }}
                    >
                      No item details available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="receipt-section">
            <div className="receipt-section-header">
              TAX SUMMARY & GRAND TOTAL
            </div>

            <div className="receipt-total-block">
              <div className="total-row">
                <span>Taxable Amount</span>
                <span>{money(taxableTotal)}</span>
              </div>

              <div className="total-row">
                <span>Total GST</span>
                <span>{money(totalGST)}</span>
              </div>

              <div className="total-row">
                <span>Discount</span>
                <span>- {money(discount)}</span>
              </div>

              <div className="total-row">
                <span>Shipping</span>
                <span>{money(shipping)}</span>
              </div>

              {handling > 0 && (
                <div className="total-row">
                  <span>Handling</span>
                  <span>{money(handling)}</span>
                </div>
              )}

              {packaging > 0 && (
                <div className="total-row">
                  <span>Packaging</span>
                  <span>{money(packaging)}</span>
                </div>
              )}

              {paymentGateway > 0 && (
                <div className="total-row">
                  <span>Payment Gateway</span>
                  <span>{money(paymentGateway)}</span>
                </div>
              )}

              {otherCharges.map((charge: any, index: number) => (
                <div className="total-row" key={index}>
                  <span>{charge.label || "Other Charge"}</span>
                  <span>{money(charge.amount)}</span>
                </div>
              ))}

              <div className="total-row grand">
                <span>GRAND TOTAL</span>
                <strong>{money(grandTotal)}</strong>
              </div>

              <div className="total-row">
                <span>Amount Received</span>
                <span>{money(amountReceived)}</span>
              </div>

              <div className="total-row">
                <span>Balance Due</span>
                <span>{money(balanceDue)}</span>
              </div>
            </div>
          </div>

          {/* Declaration */}
          <div className="receipt-terms">
            <p>
              <strong>Terms & Conditions:</strong>{" "}
              This is a digital order receipt for your records.
            </p>

            <p>
              <strong>Declaration:</strong>{" "}
              Verified digital order summary issued by
              NX Sports Gear Private Limited.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}