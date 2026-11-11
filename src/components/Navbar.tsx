"use client";

import Link from "next/link";
import { useCart } from "@/src/context/CartContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/src/lib/supabase";

export default function Navbar() {
  const router = useRouter();
  const { cartCount } = useCart();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user || null);
    };

    getUser();

    // 🔥 listen realtime auth changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const toggleMobileNav = () => {
    const el = document.getElementById("mobileNav");
    if (el) el.classList.toggle("open");
  };

  return (
    <nav className="navbar" id="navbar">
      <div className="nav-inner">

        <a href="/">
          <img className="nav-logo-img" alt="Logo" src="https://vhjphwsbneabpsoxyxti.supabase.co/storage/v1/object/public/logos/ll.png" />
        </a>

        <ul className="nav-links">
          <li><Link href="/#categories-section">Shop</Link></li>
          <li><Link href="/#products-section">New Arrivals</Link></li>
          <li><Link href="/#offers-section">Offers</Link></li>
          <li><Link href="/#reviews-section">Reviews</Link></li>
          <li><Link href="/#support-section">Support</Link></li>
        </ul>

        <div className="nav-right">

          <Link href="/cart" className="nav-btn" style={{ position: "relative" }}>
            <svg viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
            </svg>

            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </Link>

          {/* 🔥 AUTH FIX */}
          {!user ? (
            <button
              className="btn-cta-sm"
              onClick={() => router.push("/auth/register")}
            >
              Sign In
            </button>
          ) : (
            <div
              className="avatar avatar-sm"
              onClick={() => router.push("/profile")}
            >
              {user?.email?.charAt(0).toUpperCase() || "U"}
            </div>
          )}

          <button
            className="hamburger"
            onClick={toggleMobileNav}
          >
            <span></span><span></span><span></span>
          </button>

        </div>
      </div>
    </nav>
  );
}