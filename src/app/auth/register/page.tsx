"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Mail, Lock, ArrowLeft } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed.");
        return;
      }

      router.push("/auth/callback");

    } catch (err) {
      setError("Server error.");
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

        <p className="eyebrow">
          CREATE ACCOUNT
        </p>

        <h1 className="display-md">
          REGISTER
        </h1>

        <p className="body-sm">
          Create your account to get started.
        </p>

        <form onSubmit={handleRegister}>

          <div className="login-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-input">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="login-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Account →"}
          </button>

          <a
            href="/auth/login"
            className="forgot-link"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              marginTop: "20px",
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