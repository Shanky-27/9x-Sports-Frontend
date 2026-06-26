"use client";

export default function FooterModal({ type, onClose }: any) {
  if (!type) return null;

const contentMap: any = {
  terms: {
    title: "Terms of Service",
    content: (
      <>
        <p><strong>Effective Date:</strong> 26/06/2026</p>

        <p>
          Welcome to NX Sports Private Limited (“NX Sports”, “we”, “our”, or “us”).
          By using our website, app, or services, you agree to these Terms.
        </p>

        <h5>1. Eligibility</h5>
        <p>You must be at least 18 years old or have guardian consent.</p>

        <h5>2. User Accounts</h5>
        <ul>
          <li>Provide accurate information</li>
          <li>Keep login details secure</li>
          <li>You are responsible for account activity</li>
        </ul>

        <h5>3. Orders & Payments</h5>
        <ul>
          <li>Orders may be accepted or rejected</li>
          <li>Pricing errors can be corrected</li>
          <li>Payments must be valid and approved</li>
        </ul>

        <h5>4. Shipping</h5>
        <p>Delivery timelines are estimates and may vary due to logistics or external issues.</p>

        <h5>5. Liability</h5>
        <p>
          We are not liable for indirect or consequential damages.
          Maximum liability is limited to order value.
        </p>

        <h5>6. Intellectual Property</h5>
        <p>
          All branding, designs, and content belong to NX Sports and cannot be reused without permission.
        </p>

        <h5>7. Governing Law</h5>
        <p>These Terms are governed by the laws of India, Mumbai jurisdiction.</p>

        <h5>Contact</h5>
        <p>📧 nxsportsgearofficial@gmail.com</p>
        <p>📞 +91 9326408468</p>
      </>
    ),
  },

  privacy: {
    title: "Privacy Policy",
    content: (
      <>
        <p>
          NX Sports Private Limited (“NX Sports”, “we”, “our”, or “us”) respects your privacy
          and is committed to protecting your personal information.
        </p>

        <h5>1. Information We Collect</h5>
        <ul>
          <li>Full name, email, phone number</li>
          <li>Shipping & billing address</li>
          <li>Order and purchase history</li>
          <li>Device, browser, and usage data</li>
        </ul>

        <h5>2. Payment Information</h5>
        <p>
          Payments are processed via secure third-party gateways.
          We do not store card details, CVV, or UPI PIN.
        </p>

        <h5>3. How We Use Data</h5>
        <ul>
          <li>Process and deliver orders</li>
          <li>Customer support</li>
          <li>Improve website experience</li>
          <li>Fraud prevention</li>
          <li>Marketing (if permitted)</li>
        </ul>

        <h5>4. Cookies</h5>
        <p>
          We use cookies to improve user experience, analytics, and personalization.
        </p>

        <h5>5. Data Sharing</h5>
        <ul>
          <li>Payment providers</li>
          <li>Shipping partners</li>
          <li>Analytics tools</li>
        </ul>

        <p>We never sell your personal data.</p>

        <h5>6. Data Security</h5>
        <p>
          We use encryption and secure systems to protect your data,
          but no system is 100% secure.
        </p>

        <h5>7. Your Rights</h5>
        <ul>
          <li>Access your data</li>
          <li>Request correction or deletion</li>
          <li>Opt out of marketing</li>
        </ul>

        <h5>8. Contact</h5>
        <p>📧 nxsportsgearofficial@gmail.com</p>
      </>
    ),
  },
};
  const data = contentMap[type];

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-box legal-modal" onClick={(e) => e.stopPropagation()}>

        <div className="modal-header">
          <h4>{data.title}</h4>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body legal-body">
          {data.content}
        </div>

      </div>
    </div>
  );
}