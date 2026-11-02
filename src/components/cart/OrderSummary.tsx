"use client";
import { useState } from "react";
import toast from "react-hot-toast";
interface Props {
  cart: any[];
  total: number;
  shipping: any;
  step: number;
  onCheckout: () => void;
  discount: number;
  couponCode: string;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

export default function OrderSummary({
  cart,
  total,
  shipping,
  step,
  onCheckout,
  discount,
  couponCode,
  applyCoupon,
  removeCoupon,
}: Props) {
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  const shippingCharge = Number(shipping?.total || 0);
  const finalTotal = Math.max(0, total - discount) + shippingCharge;

  const handleApplyCoupon = () => {
    const success = applyCoupon(couponInput);

    if (success) {
      setCouponError("");
      toast.success("10% discount applied!");
    } else {
      setCouponError("Invalid coupon code. Try NXELITE.");
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponInput("");
    setCouponError("");
    toast.success("Coupon removed");
  };

  return (
    <aside className="summary-card">

      <h2>Order Summary</h2>

      <div className="summary-row">
        <span>Items</span>
        <span>{cart.reduce((sum, item) => sum + (item.qty || 1), 0)}</span>
      </div>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>₹{total.toLocaleString("en-IN")}</span>
      </div>

      {/* COUPON */}
      {step === 1 && (
        <div className="coupon-section">
          <label htmlFor="coupon-code">Coupon code</label>

          {couponCode ? (
            <div className="coupon-applied">
              <span>✓ {couponCode} applied</span>
              <button type="button" onClick={handleRemoveCoupon}>
                Remove
              </button>
            </div>
          ) : (
            <>
              <div className="coupon-input-row">
                <input
                  id="coupon-code"
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    setCouponError("");
                  }}
                />

                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={!couponInput.trim()}
                >
                  Apply
                </button>
              </div>

              {couponError && (
                <p className="coupon-error">{couponError}</p>
              )}
            </>
          )}
        </div>
      )}

      {discount > 0 && (
        <div className="summary-row coupon-discount">
          <span>Discount (10%)</span>
          <span>-₹{discount.toLocaleString("en-IN")}</span>
        </div>
      )}

      <div className="summary-row">
        <span>Shipping</span>
        <span>₹{shippingCharge.toLocaleString("en-IN")}</span>
      </div>

      <hr />

      <div className="summary-row total">
        <span>Total</span>
        <span>₹{finalTotal.toLocaleString("en-IN")}</span>
      </div>

      {step === 1 && (
        <button
          className="primary-btn"
          onClick={onCheckout}
        >
          Continue Checkout
        </button>
      )}

    </aside>
  );
}