"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  // 🔥 IMPORTANT: session capture from email link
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
      <div className="auth-wrap">
        <h2>Verifying reset link...</h2>
      </div>
    );
  }

  return (
    <div className="auth-wrap">
      <h1 className="display-md">Reset Password</h1>

      <form onSubmit={handleReset} className="auth-card">

        <input
          className="input"
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn" disabled={loading}>
          {loading ? "Updating..." : "Reset Password"}
        </button>

      </form>
    </div>
  );
}