interface Props {
  cart: any[];
  total: number;
  shipping: any;
  step: number;
  onCheckout: () => void;
}

export default function OrderSummary({
  cart,
  total,
  shipping,
  step,
  onCheckout,
}: Props) {

  const shippingCharge =
    shipping?.total || 0;

  return (
    <aside className="summary-card">

      <h2>Order Summary</h2>

      <div className="summary-row">
        <span>Items</span>
        <span>{cart.length}</span>
      </div>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>₹{total}</span>
      </div>

      <div className="summary-row">
        <span>Shipping</span>
        <span>
          ₹{shippingCharge}
        </span>
      </div>

      <hr />

      <div className="summary-row total">

        <span>Total</span>

        <span>
          ₹{total + shippingCharge}
        </span>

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