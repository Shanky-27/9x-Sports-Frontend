"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { User, Mail, Phone, Save, LogOut, Package } from "lucide-react";
import { supabase } from "@/src/lib/supabase";
import Link from "next/link";
export default function ProfilePage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();

      const user = data.user;

      if (!user) return;

      setEmail(user.email || "");
      setName(user.user_metadata?.name || "");
      setPhone(user.user_metadata?.phone || "");
    };

    loadUser();
  }, []);

  const validateIndianPhone = (phone: string) => /^[6-9]\d{9}$/.test(phone);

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
        country: "IN",
      },
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Profile updated successfully!");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem("token");
    window.location.href = "/auth/login";
  };

  return (
    <main className="login-screen">

      <div className="login-card">

        <Image
          src="/ll.png"
          alt="Logo"
          width={90}
          height={90}
          className="login-logo"
        />

        <div className="avatar avatar-lg">
          {email.charAt(0).toUpperCase() || "U"}
        </div>

        <p className="eyebrow">ACCOUNT SETTINGS</p>

        <h1 className="display-md">PROFILE</h1>

        <p className="body-sm">
          Manage your personal information.
        </p>

        <div className="login-input">
          <User size={18}/>
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />
        </div>

        <div className="phone-group">

          <div className="country-code">
            🇮🇳 +91
          </div>

          <div className="login-input phone-input">
            <Phone size={18}/>
            <input
              placeholder="10-digit mobile number"
              value={phone}
              maxLength={10}
              onChange={(e)=>setPhone(e.target.value)}
            />
          </div>

        </div>

        <div className="login-input">
          <Mail size={18}/>
          <input
            value={email}
            disabled
          />
        </div>

        <button
          className="login-btn"
          onClick={handleSave}
          disabled={loading}
        >
          <Save size={18}/>
          {loading ? " Saving..." : " Save Changes"}
        </button>
<Link
  href="/my-orders"
  className="login-btn"
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    textDecoration: "none",
    marginTop: "12px",
    marginBottom: "12px",
  }}
>
  <Package size={18} />
  My Orders
</Link>
<Link href="/track-order" className="login-btn"
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    textDecoration: "none",
    marginTop: "12px",
    marginBottom: "12px",
  }}>
  Track Your Order
</Link>
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={18}/>
          Logout
        </button>

      </div>

    </main>
  );
} 