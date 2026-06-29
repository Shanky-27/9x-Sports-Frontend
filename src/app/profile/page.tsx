"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/src/lib/supabase";

export default function ProfilePage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();

      const user = data?.user;

      if (!user) return;

      setEmail(user.email || "");
      setName(user.user_metadata?.name || "");
      setPhone(user.user_metadata?.phone || "");
    };

    loadUser();
  }, []);

  // PHONE VALIDATION
  const validateIndianPhone = (phone: string) => {
    const regex = /^[6-9]\d{9}$/;
    return regex.test(phone);
  };

  const handleSave = async () => {
    setLoading(true);

    if (phone && !validateIndianPhone(phone)) {
      alert("Invalid Indian phone number");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.updateUser({
      data: {
        name,
        phone,
        country: "IN", // fixed India (you can extend later)
      },
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    alert("Profile updated successfully");
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("token");
    window.location.href = "/auth/login";
  };

  return (
    <div className="auth-wrap">
      <h1 className="display-md">Profile</h1>

      <div className="auth-card">

        {/* Avatar */}
        <div className="profile-big">
          {email?.charAt(0).toUpperCase() || "U"}
        </div>

        <input
          className="input"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* PHONE INPUT WITH INDIA CODE UI */}
        <div style={{ display: "flex", gap: "10px" }}>
          <span
            style={{
              padding: "12px",
              background: "var(--c-surface2)",
              border: "1px solid var(--c-border)",
              borderRadius: "var(--r-md)",
            }}
          >
            🇮🇳 +91
          </span>

          <input
            className="input"
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={10}
          />
        </div>

        <input className="input" value={email} disabled />

        <button className="btn" onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Save Profile"}
        </button>

        <button
          className="btn"
          style={{ background: "var(--c-danger)" }}
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>
    </div>
  );
}