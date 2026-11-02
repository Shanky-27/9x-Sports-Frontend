interface Props {
  shipping: any;

  loading: boolean;

  onBack: () => void;

  onPlace: () => void;
}

export default function ShippingCard({
  shipping,

  loading,

  onBack,

  onPlace,
}: Props) {
  return (
    <div className="shipping-card">
      <h2>Recommended Delivery</h2>

      <div className="courier-box">
        <div>
          <h3>{shipping?.carrierName || "Courier"}</h3>

          <p>{shipping?.mode || "Express"}</p>
        </div>

        <div className="delivery-price">
          <h3>₹{shipping?.total || 0}</h3>

          <p>{shipping?.tatDays || "--"} Days</p>
        </div>
      </div>

      <div className="form-actions">
        <button className="secondary-btn" onClick={onBack}>
          Back
        </button>

        <button className="primary-btn" onClick={onPlace} disabled={loading}>
          {loading ? "Creating..." : "Place Order"}
        </button>
      </div>
</div>

);


}