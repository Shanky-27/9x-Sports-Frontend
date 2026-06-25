"use client";

import { useEffect, useState } from "react";

export default function Checkout() {
  const [product, setProduct] =
    useState<any>(null);

  useEffect(() => {
    const data =
      localStorage.getItem(
        "checkoutProduct"
      );

    if (data) {
      setProduct(JSON.parse(data));
    }
  }, []);

  if (!product) return null;

  return (
    <div>

      <h1>Checkout</h1>

      <h2>{product.name}</h2>

      <div
        dangerouslySetInnerHTML={{
          __html: product.price,
        }}
      />

      <form>

        <input
          placeholder="Full Name"
        />

        <input
          placeholder="Phone"
        />

        <input
          placeholder="Address"
        />

      </form>

      <button>
        Pay Now
      </button>

    </div>
  );
}