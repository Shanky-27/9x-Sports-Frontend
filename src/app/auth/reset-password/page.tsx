"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Lock, ArrowLeft } from "lucide-react";
import { supabase } from "@/src/lib/supabase";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (data.session) {
        setReady(true);
      } else {
        router.push("/auth/login");
      }
    };

    checkSession();
  }, [router]);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Password updated successfully!");
    router.push("/auth/login");
  };

  if (!ready) {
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

          <p className="eyebrow">VERIFYING</p>

          <h1 className="display-md">RESET LINK</h1>

          <p className="body-sm">
            Please wait while we verify your reset link...
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "30px",
            }}
          >
            <div className="loading-spinner">
              ⟳
            </div>
          </div>

        </div>
      </main>
    );
  }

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
          SECURITY
        </p>

        <h1 className="display-md">
          RESET PASSWORD
        </h1>

        <p className="body-sm">
          Choose a strong new password for your account.
        </p>

        <form onSubmit={handleReset}>

          <div className="login-input">
            <Lock size={18} />

            <input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading
              ? "Updating..."
              : "Update Password →"}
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