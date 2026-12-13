"use client";
import { siGooglepay, siPhonepe } from "simple-icons/icons";
function BrandIcon({
  path,
  color,
}: {
  path: string;
  color: string;
}) {
  return (
    <svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true">
      <path d={path} fill={`#${color}`} />
    </svg>
  );
}

export default function PaymentMethods() {
  return (
    <div className="payment-section">
      <p className="eyebrow" style={{ marginBottom: "6px" }}>
        Secure Checkout
      </p>
      <p className="body-sm">
        Multiple secure payment options. Your data is always protected.
      </p>

      <div className="payment-methods payment-logos-only">
        {/* UPI */}
        <div className="pay-chip" title="UPI">
          <svg viewBox="0 0 110 48" width="90" height="40">
  <path d="M5 8 L17 8 L27 24 L17 40 L5 40 L15 24 Z" fill="#F58220" />
  <path d="M23 8 L35 8 L45 24 L35 40 L23 40 L33 24 Z" fill="#387EDB" />
  <path d="M41 8 L53 8 L63 24 L53 40 L41 40 L51 24 Z" fill="#54B848" />
  <text x="68" y="29" fontSize="16" fontWeight="bold" fill="currentColor">
    UPI
  </text>
</svg>
        </div>

        {/* Google Pay */}
        <div className="pay-chip" title="Google Pay">
          <BrandIcon path={siGooglepay.path} color={siGooglepay.hex} />
        </div>

        {/* PhonePe */}
        <div className="pay-chip" title="PhonePe">
          <BrandIcon path={siPhonepe.path} color={siPhonepe.hex} />
        </div>

        {/* Debit Card */}
        <div className="pay-chip" title="Debit Card">
          <svg viewBox="0 0 48 36" width="44" height="36">
            <rect x="2" y="3" width="44" height="30" rx="5" fill="#64748B" />
            <rect x="2" y="10" width="44" height="6" fill="#E2E8F0" />
            <rect x="7" y="22" width="10" height="6" rx="2" fill="#CBD5E1" />
            <path d="M29 25 H39" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

      </div>
    </div>
  );
}