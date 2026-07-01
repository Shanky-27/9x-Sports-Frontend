"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

export default function MobileNav() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user || null);
    };

    getUser();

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
    <div className="mobile-nav" id="mobileNav">
      <button className="mobile-nav-close" onClick={toggleMobileNav}>
        &#10005;
      </button>

      <a href="#categories-section" onClick={toggleMobileNav}>
        Shop
      </a>
      <a href="#products-section" onClick={toggleMobileNav}>
        New Arrivals
      </a>
      <a href="#offers-section" onClick={toggleMobileNav}>
        Offers
      </a>
      <a href="#reviews-section" onClick={toggleMobileNav}>
        Reviews
      </a>
      <a href="#support-section" onClick={toggleMobileNav}>
        Support
      </a>

      {/* Auth Button */}
      {!user ? (
        <button
          className="btn-cta-sm"
          onClick={() => {
            toggleMobileNav();
            router.push("/auth/register");
          }}
        >
          Sign In
        </button>
      ) : (
        <div
          className="mobile-profile"
          onClick={() => {
            toggleMobileNav();
            router.push("/profile");
          }}
        >
        </div>
      )}
    </div>
  );
}