"use client";

import { useEffect, useState } from "react";
import ProductModal from "./ProductModal";
import { useCart } from "@/src/context/CartContext";
import { supabase } from "@/src/lib/supabase";
import Link from "next/link";
import { getProductPath } from "@/src/lib/product-seo";

export default function ProductSection() {
const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Products fetch error:", error);
        setLoading(false);
        return;
      }

      setProducts(data || []);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.category === activeFilter);

  const filterProducts = (cat: string) => {
    setActiveFilter(cat);
  };

  return (
    <section
      className="section"
      id="products-section"
      style={{ background: "var(--c-surface)" }}
    >
      <div className="container">
        <div className="section-header-flex reveal in">
          <div>
            {/* <p className="eyebrow">Featured Collection</p> */}

            <h2
              className="display-md"
              style={{
                marginTop: 10,
                color: "var(--c-blue)",
              }}
            >
              Featured Collection
            </h2>
          </div>

          <div>
            <div
              id="product-filters"
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              <button
                className={
                  activeFilter === "all"
                    ? "tag tag-blue active-filter"
                    : "tag"
                }
                style={
                  activeFilter === "all"
                    ? {
                        cursor: "pointer",
                        padding: "8px 16px",
                      }
                    : {
                        cursor: "pointer",
                        padding: "8px 16px",
                        background: "transparent",
                        color: "var(--c-text2)",
                        border: "1px solid var(--c-border)",
                      }
                }
                onClick={() => filterProducts("all")}
              >
                All
              </button>

              <button
                className={
                  activeFilter === "boots"
                    ? "tag tag-blue active-filter"
                    : "tag"
                }
                style={
                  activeFilter === "boots"
                    ? {
                        cursor: "pointer",
                        padding: "8px 16px",
                      }
                    : {
                        cursor: "pointer",
                        padding: "8px 16px",
                        background: "transparent",
                        color: "var(--c-text2)",
                        border: "1px solid var(--c-border)",
                      }
                }
                onClick={() => filterProducts("boots")}
              >
                Boots
              </button>

              {/* <button
                className={
                  activeFilter === "balls"
                    ? "tag tag-blue active-filter"
                    : "tag"
                }
                style={
                  activeFilter === "balls"
                    ? {
                        cursor: "pointer",
                        padding: "8px 16px",
                      }
                    : {
                        cursor: "pointer",
                        padding: "8px 16px",
                        background: "transparent",
                        color: "var(--c-text2)",
                        border: "1px solid var(--c-border)",
                      }
                }
                onClick={() => filterProducts("balls")}
              >
                Balls
              </button>

              <button
                className={
                  activeFilter === "jerseys"
                    ? "tag tag-blue active-filter"
                    : "tag"
                }
                style={
                  activeFilter === "jerseys"
                    ? {
                        cursor: "pointer",
                        padding: "8px 16px",
                      }
                    : {
                        cursor: "pointer",
                        padding: "8px 16px",
                        background: "transparent",
                        color: "var(--c-text2)",
                        border: "1px solid var(--c-border)",
                      }
                }
                onClick={() => filterProducts("jerseys")}
              >
                Jerseys
              </button>

              <button
                className={
                  activeFilter === "gloves"
                    ? "tag tag-blue active-filter"
                    : "tag"
                }
                style={
                  activeFilter === "gloves"
                    ? {
                        cursor: "pointer",
                        padding: "8px 16px",
                      }
                    : {
                        cursor: "pointer",
                        padding: "8px 16px",
                        background: "transparent",
                        color: "var(--c-text2)",
                        border: "1px solid var(--c-border)",
                      }
                }
                onClick={() => filterProducts("gloves")}
              >
                Gloves
              </button> */}
            </div>
          </div>
        </div>

       {/* PRODUCTS GRID (renderProducts converted) */}
        <div className="products-grid reveal in" id="products-grid">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="product-card"
               onClick={() => setSelectedProduct(p)}
            >
              <div className="product-image">
                <div className="product-badge">
                  <span className={`tag ${p.badgeType}`}>
                    {p.badge}
                  </span>
                </div>

<img
  src={p.image}
  alt={p.name}
  loading="lazy"
/>

                <div className="product-quick">
         {/* <button
  className="product-quick-btn"
  onClick={(e) => {
    e.stopPropagation();

    addToCart(p);

    console.log("Added", p);
  }}
>
  Add to Cart
</button> */}
                </div>
              </div>

              <div className="product-info">
                <div className="product-brand">
                  {p.brand}
                </div>

                <div className="product-name">
  <Link
    href={getProductPath(p)}
    onClick={(e) => e.stopPropagation()}
  >
    {p.name}
  </Link>
</div>

                {/* <div className="product-rating">
                  <span
                    className="stars"
                    dangerouslySetInnerHTML={{
                      __html: p.stars,
                    }}
                  />
                  <span className="rating-count">
                    ({p.reviews})
                  </span>
                </div> */}

                <div className="product-pricing">
                  <span className="price-now">
  ₹{Number(p.price).toLocaleString("en-IN")}
</span>

                  {p.original_price && (
  <span className="price-was">
    ₹{Number(p.original_price).toLocaleString("en-IN")}
  </span>
)}

                  <span className="price-off">
                    {p.off}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <ProductModal
  product={selectedProduct}
  onClose={() => setSelectedProduct(null)}
/>
      </div>
    </section>
  );
}