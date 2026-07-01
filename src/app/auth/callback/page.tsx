"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import Image from "next/image";
import { Loader2 } from "lucide-react";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const run = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        router.replace("/");
      } else {
        router.replace("/auth/login");
      }
    };

    run();
  }, [router]);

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

        <p className="eyebrow">AUTHENTICATION</p>

        <h1 className="display-md">VERIFYING</h1>

        <p className="body-sm">
          Please wait while we verify your account...
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "30px",
          }}
        >
          <Loader2
            size={42}
            className="loading-spinner"
          />
        </div>

      </div>
    </main>
  );
}