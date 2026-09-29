"use client";

import { useState } from "react";
import { useCart } from "@/src/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProductModal({ product, onClose }: any) {
  const { addToCart } = useCart();
  const router = useRouter();

  const [size, setSize] = useState("");

  if (!product) return null;

  const cleanPrice = Number(product.price) || 0;
  const originalPrice = Number(product.original_price) || 0;

  // Available sizes from database
  const sizes = Array.isArray(product.sizes)
    ? product.sizes
    : [];

  // Stock by size from database
  const stockBySize =
    product.stock_by_size || {};

  const selectedStock =
    size ? Number(stockBySize[size] || 0) : 0;

  const handleAddToCart = () => {
    if (!size) {
      alert("Please select a size");
      return;
    }

    if (selectedStock <= 0) {
      alert(`Size ${size} is out of stock`);
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      size,
      price: cleanPrice,
    });

    onClose();
    router.push("/cart");
  };

  return (
    <div
      className="modal-overlay open"
      onClick={onClose}
    >
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER */}
        <div className="modal-header">
          <h4>{product.name}</h4>

          <button
            className="modal-close-btn"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        {/* BODY */}
        <div className="modal-body">
          {/* IMAGE */}
          <div className="modal-img">
            <img
              src={product.image}
              alt={product.name}
            />
          </div>
          {/* DETAILS */}
          <div className="modal-details">
            <p>{product.brand}</p>
            {/* PRICE */}
            <div className="product-pricing">
              <span className="price-now">
                ₹{cleanPrice.toLocaleString("en-IN")}
              </span>

              {originalPrice > cleanPrice && (
                <span
                  style={{
                    textDecoration: "line-through",
                    marginLeft: 10,
                  }}
                >
                  ₹{originalPrice.toLocaleString("en-IN")}
                </span>
              )}

            </div>
            {/* DESCRIPTION */}
            <p>
              {product.description ||
                "Premium performance football boots designed for speed & control."}
            </p>
            {/* SIZE */}
            <div className="size-wrapper">
              <p className="size-label">
                Select Size:
              </p>
              <div className="size-selector">
                {sizes.map((s: string) => {
                  const stock = Number(
                    stockBySize[String(s)] || 0
                  );
                  const outOfStock = stock <= 0;
                  return (
                    <button
                      key={s}
                      disabled={outOfStock}
                      onClick={() =>
                        setSize(String(s))
                      }
                      className={`size-btn ${
                        size === String(s)
                          ? "active"
                          : ""
                      }`}
                      style={{
                        opacity: outOfStock ? 0.35 : 1,
                        cursor: outOfStock
                          ? "not-allowed"
                          : "pointer",
                      }}
                    >
                      {s}
                    </button>
                  );})}
              </div>
            </div>
            {/* SELECTED SIZE STOCK */}
            {size && (
              <p style={{ marginTop: 10 }}>
                {selectedStock > 0 ? (
                  <span
                    style={{ color: "#4ade80" }}
                  >
                    {selectedStock} left in stock
                  </span>
                ) : (
                  <span
                    style={{ color: "#ef4444" }}
                  >
                    Out of stock
                  </span>
                )}
              </p>
            )}
            {/* ADD TO CART */}
            <button
              className="modal-add-btn"
              onClick={handleAddToCart}
              disabled={!size || selectedStock <= 0}
              style={{
                opacity:
                  !size || selectedStock <= 0
                    ? 0.5
                    : 1,

                cursor:
                  !size || selectedStock <= 0
                    ? "not-allowed"
                    : "pointer",
              }}
            >
              {!size
                ? "Select Size"
                : selectedStock <= 0
                ? "Out of Stock"
                : "Add to Cart"}
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}