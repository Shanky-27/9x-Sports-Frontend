"use client";

import { useCart } from "@/src/context/CartContext";
import { useRouter } from "next/navigation";
import Cursor from "@/src/components/Cursor";

export default function CartPage() {
  const {
    cart,
    addToCart,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useCart();

  const router = useRouter();

  // ✅ SAFE PRICE PARSER
  const getPrice = (price: any) => {
    if (typeof price === "number") return price;
    return Number(String(price).replace(/[^0-9]/g, "")) || 0;
  };

  // ✅ TOTAL CALCULATION
  const total = cart.reduce((sum: number, item: any) => {
    const price = getPrice(item.price);
    const qty = item.qty || 1;
    return sum + price * qty;
  }, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    localStorage.setItem("checkoutCart", JSON.stringify(cart));
    router.push("/checkout");
  };

  return (
    <>
      <Cursor />

      <div className="cart-page">

        {/* EMPTY CART */}
        {cart.length === 0 ? (
          <div className="empty-cart-premium">
            <div className="empty-glow"></div>

            <div className="empty-icon">🛒</div>

            <h2 className="empty-title">Your cart is empty</h2>

            <p className="empty-subtitle">
              Looks like you haven’t added anything yet.  
              Discover premium gear built for performance.
            </p>

            <button
              className="empty-cta"
              onClick={() => router.push("/")}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* CART ITEMS */}
            <div className="cart-list">
              {cart.map((item: any) => (
                <div
                  key={`${item.id}-${item.size}`}   // ✅ FIXED KEY
                  className="cart-item"
                >
                  <img
                    src={item.image || "/hero.png"}
                    alt={item.name}
                    className="cart-img"
                  />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <h3>Size: {item.size}</h3>

                    {/* ✅ SAFE PRICE DISPLAY */}
                    <p>
                      ₹{getPrice(item.price).toLocaleString("en-IN")}
                    </p>

                    {/* QTY CONTROLS */}
                    <div className="qty-box">
                      <button
                        onClick={() =>
                          decreaseQty(item.id, item.size)
                        }
                      >
                        -
                      </button>

                      <span>{item.qty || 1}</span>

                      <button
                        onClick={() => addToCart(item)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* REMOVE */}
                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromCart(item.id, item.size)
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* SUMMARY */}
            <div className="cart-summary">
              <h2>
                Total: ₹{total.toLocaleString("en-IN")}
              </h2>

              <div className="cart-actions">
                <button onClick={clearCart}>
                  Clear
                </button>

                <button>
                  Buy Now / Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}