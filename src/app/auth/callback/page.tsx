"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
  const run = async () => {
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
      router.replace("/");
    } else {
      router.replace("/auth/login");
    }
  };

  run();
}, [router]);

  return (
    <div className="auth-wrap">
      <h2 className="display-sm">Verifying email...</h2>
      <p className="body-sm">Please wait</p>
    </div>
  );
}