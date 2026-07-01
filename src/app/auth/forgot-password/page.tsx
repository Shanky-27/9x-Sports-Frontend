"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Error sending email");
        return;
      }

      setMessage("✅ Reset link sent! Check your email.");

    } catch (err) {
      setMessage("❌ Server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-screen">
      <div className="login-card">

        <Image
          src="/logo.png"
          alt="Logo"
          width={120}
          height={120}
          className="login-logo"
        />

        <p className="eyebrow">ACCOUNT RECOVERY</p>

        <h1 className="display-md">FORGOT PASSWORD</h1>

        <p className="body-sm">
          Enter your registered email address and we'll send you a password reset link.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="login-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {message && (
            <p
              className="login-error"
              style={{
                color: message.startsWith("✅")
                  ? "var(--c-success)"
                  : "var(--c-danger)"
              }}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Reset Link →"}
          </button>

          <a
            href="/auth/login"
            className="forgot-link"
            style={{
              marginTop: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <ArrowLeft size={16} />
            Back to Login
          </a>

        </form>

      </div>
    </main>
  );
}