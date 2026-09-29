"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      alert("Please enter your email address.");
      return;
    }

    // Basic frontend validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      alert("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/newsletter/subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: normalizedEmail,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Something went wrong. Please try again.");
        return;
      }

      // Already subscribed
      if (data.message === "You're already subscribed to NX.") {
        alert("You're already subscribed to NX! ⚡");
      }

      // New subscriber
      else {
        alert(
          "Welcome to NX! ⚡\n\nYou're officially on the list. Check your inbox for a welcome email."
        );

        setEmail("");
      }
    } catch (error) {
      console.error("Newsletter subscription error:", error);

      alert("Unable to subscribe right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="newsletter-section">
      <div className="newsletter-inner">
        
        <div className="reveal in">
          <p className="eyebrow">Stay in the game</p>
          <h2 className="display-md" style={{ marginTop: "10px", color: "var(--c-chrome-hi)" }}>
            Early Access<br />to New Drops
          </h2>
          <p className="body-sm" style={{ marginTop: "16px", maxWidth: "360px" }}>
            Get exclusive deals, first access to limited releases, and football content. No spam, ever.
          </p>
        </div>

        <div className="reveal reveal-delay-1 in">
          <div className="newsletter-form">
            <input
              type="email"
              className="newsletter-input"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubscribe();
                }
              }}
              disabled={loading}
            />
            <button className="newsletter-submit"onClick={handleSubscribe} disabled={loading}>{loading ? "Subscribing..." : "Subscribe"}</button>
          </div>

          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.58rem",
              letterSpacing: "0.12em",
              color: "var(--c-text3)",
              marginTop: "12px",
            }}
          >
            We respect your privacy. Unsubscribe any time.
          </p>
        </div>

      </div>
    </div>
  );
}