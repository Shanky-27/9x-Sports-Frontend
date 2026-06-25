"use client";

import { useState } from "react";
import { useCart } from "@/src/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProductModal({ product, onClose }: any) {
  const { addToCart } = useCart();
  const router = useRouter();

  const [size, setSize] = useState("");

  if (!product) return null;

  const handleAddToCart = () => {
  if (!size) {
    alert("Please select a size");
    return;
  }

  const cleanPrice = Number(
    String(product.price).replace(/[^0-9]/g, "")
  );

  const cleanOrig = Number(
    String(product.orig).replace(/[^0-9]/g, "")
  );

  addToCart({
    id: product.id,
    name: product.name,
    image: product.image,
    size,
    price: cleanPrice,   // ✅ NUMBER ONLY
  });

  onClose();
  router.push("/cart");
};

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>

        <div className="modal-header">
          <h4>{product.name}</h4>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="modal-img">
            <img src="/hero.png" alt={product.name} />
          </div>

          <div className="modal-details">
            <p>{product.brand}</p>

            <div className="product-pricing">
 <span className="price-now">
  ₹{Number(String(product.price).replace(/[^0-9]/g, "")).toLocaleString("en-IN")}
</span>
              <span
                style={{ textDecoration: "line-through", marginLeft: 10 }}
                dangerouslySetInnerHTML={{ __html: product.orig }}
              />
            </div>

            <p>Premium performance football boots designed for speed & control.</p>

           {/* ✅ SIZE SELECTOR */}
<div className="size-wrapper">
  <p className="size-label">Select Size:</p>

  <div className="size-selector">
    {["6", "7", "8", "9", "10", "11"].map((s) => (
      <button
        key={s}
        onClick={() => setSize(s)}
        className={`size-btn ${size === s ? "active" : ""}`}
      >
        {s}
      </button>
    ))}
  </div>
</div>
            {/* ✅ ONLY ADD TO CART */}
            <button className="modal-add-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}