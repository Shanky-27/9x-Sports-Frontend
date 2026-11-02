"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/src/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProductModal({ product, onClose }: any) {
  const { addToCart } = useCart();
  const router = useRouter();

  const [size, setSize] = useState("");
  const [imageIndex, setImageIndex] = useState(0);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Support multiple images and the existing single-image format
  const images: string[] = Array.isArray(product?.images)
    ? product.images.filter(
        (img: unknown) => typeof img === "string" && img.length > 0
      )
    : [];

  const productImages =
    images.length > 0
      ? images
      : product?.image
        ? [product.image]
        : [];

  // Reset image and size when switching products
  useEffect(() => {
    setImageIndex(0);
    setSize("");
    setShowSizeGuide(false);
  }, [product?.id]);

  if (!product) return null;

  const cleanPrice = Number(product.price) || 0;
  const originalPrice = Number(product.original_price) || 0;

  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const stockBySize = product.stock_by_size || {};

  const selectedStock = size
    ? Number(stockBySize[size] || 0)
    : 0;

  const showPreviousImage = () => {
    setImageIndex((current) =>
      current === 0 ? productImages.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    setImageIndex((current) =>
      (current + 1) % productImages.length
    );
  };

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
      image: productImages[0] || product.image,
      size,
      price: cleanPrice,
    });

    onClose();
    router.push("/cart");
  };

  return (
    <div className="modal-overlay open" onClick={onClose}>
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
            aria-label="Close product details"
          >
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="modal-body">
          {/* IMAGE GALLERY */}
          <div className="modal-img">
            {productImages.length > 0 ? (
              <>
                <img
                  key={productImages[imageIndex]}
                  src={productImages[imageIndex]}
                  alt={`${product.name} - Image ${imageIndex + 1}`}
                />

                {productImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="gallery-arrow gallery-prev"
                      onClick={showPreviousImage}
                      aria-label="Previous product image"
                    >
                      &#10094;
                    </button>

                    <button
                      type="button"
                      className="gallery-arrow gallery-next"
                      onClick={showNextImage}
                      aria-label="Next product image"
                    >
                      &#10095;
                    </button>

                    <span className="gallery-counter">
                      {imageIndex + 1} / {productImages.length}
                    </span>
                  </>
                )}
              </>
            ) : (
              <div className="gallery-empty">
                No image available
              </div>
            )}
          </div>

          {/* PRODUCT DETAILS */}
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

            {/* SIZE SELECTOR + SIZE GUIDE */}
            <div className="size-wrapper">
              <div className="size-heading">
                <p className="size-label">Select Size:</p>

                <button
                  type="button"
                  className="size-guide-trigger"
                  onClick={() => setShowSizeGuide(true)}
                  aria-label="Open size guide"
                >
                  <span className="size-guide-info">ⓘ</span>
                  Size Guide
                </button>
              </div>

              <div className="size-selector">
                {sizes.map((s: string) => {
                  const stock = Number(
                    stockBySize[String(s)] || 0
                  );

                  const outOfStock = stock <= 0;

                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={outOfStock}
                      onClick={() => setSize(String(s))}
                      className={`size-btn ${
                        size === String(s) ? "active" : ""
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
                  );
                })}
              </div>
            </div>

            {/* SELECTED SIZE STOCK */}
            {size && (
              <p style={{ marginTop: 10 }}>
                {selectedStock > 0 ? (
                  <span style={{ color: "#4ade80" }}>
                    {selectedStock} left in stock
                  </span>
                ) : (
                  <span style={{ color: "#ef4444" }}>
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
                opacity: !size || selectedStock <= 0 ? 0.5 : 1,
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

      {/* SIZE GUIDE IMAGE POPUP */}
      {showSizeGuide && (
        <div
          className="size-guide-overlay"
          onClick={() => setShowSizeGuide(false)}
        >
          <div
            className="size-guide-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Football boot size guide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="size-guide-header">
              <h3>Size Guide</h3>

              <button
                type="button"
                className="size-guide-close"
                onClick={() => setShowSizeGuide(false)}
                aria-label="Close size guide"
              >
                ✕
              </button>
            </div>

            <img
              className="size-guide-image"
              src="/nx-size-chart.jpeg"
              alt="Football boot size chart"
            />
          </div>
        </div>
      )}
    </div>
  );
}