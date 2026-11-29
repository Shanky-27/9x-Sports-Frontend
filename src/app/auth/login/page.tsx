"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/src/lib/supabase";
import { Mail, Lock, Eye } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

useEffect(() => {
  const checkUser = async () => {
    const { data } = await supabase.auth.getUser();

    if (data?.user) {
      const redirectTo = new URLSearchParams(
        window.location.search
      ).get("redirect");

      router.replace(
        redirectTo?.startsWith("/") && !redirectTo.startsWith("//")
          ? redirectTo
          : "/"
      );
    }
  };

  checkUser();
}, [router]);
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

const redirectTo =
  new URLSearchParams(window.location.search).get("redirect");

router.push(
  redirectTo?.startsWith("/") && !redirectTo.startsWith("//")
    ? redirectTo
    : "/"
);
  };

  return (
    <main className="login-page">
      <div className="auth-wrap login-screen">

  <div className="login-card">

    <Image
      src="/ll.png"
      alt="Logo"
      width={130}
      height={130}
      className="login-logo"
    />

    <p className="eyebrow">WELCOME BACK</p>

    <h1 className="display-md">LOGIN</h1>

    <p className="body-sm">
      Access your account to continue
    </p>

    <form onSubmit={handleLogin}>

      <div className="login-input">
        <Mail size={18}/>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />
      </div>

      <div className="login-input">
        <Lock size={18}/>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />
      </div>

      {error && <p className="login-error">{error}</p>}

      <button className="login-btn">
        {loading ? "Logging in..." : "Login →"}
      </button>

      <div className="login-divider">
        <span>OR</span>
      </div>

      <a
        href="/auth/forgot-password"
        className="forgot-link"
      >
        Forgot your password?
      </a>

    </form>

  </div>

</div>
    </main>
  );
}