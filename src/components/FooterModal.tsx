"use client";

export default function FooterModal({ type, onClose }: any) {
  if (!type) return null;

const contentMap: any = {
  terms: {
  title: "Terms of Service",
  content: (
    <>
      <p><strong>Effective Date:</strong> 22 June 2026</p>

      <p>
        Welcome to NX Sports Gear Private Ltd. (“NX Sports”, “we”, “our”, or “us”).
        By accessing, browsing, purchasing from, or using our website, mobile application,
        products, or services, you agree to be bound by these Terms of Service.
      </p>

      <h5>1. Eligibility</h5>
      <p>
        You must be at least 18 years old or have consent of a parent or legal guardian.
      </p>
      <p>
        By using our Services, you confirm that you have legal authority to enter this agreement.
      </p>

      <h5>2. User Accounts</h5>
      <ul>
        <li>Provide accurate and complete information</li>
        <li>Keep login credentials confidential</li>
        <li>You are responsible for all account activity</li>
        <li>Notify us of unauthorized access immediately</li>
      </ul>

      <h5>3. Orders & Payments</h5>
      <ul>
        <li>Orders are subject to acceptance and availability</li>
        <li>We may cancel or refuse any order</li>
        <li>Pricing or product errors may be corrected</li>
        <li>Additional verification may be required</li>
      </ul>

      <h5>4. Pricing & Taxes</h5>
      <p>All prices may include applicable taxes such as GST and may change without notice.</p>

      <h5>5. Shipping & Delivery</h5>
      <p>Delivery timelines are estimates only and not guaranteed.</p>
      <ul>
        <li>Courier delays</li>
        <li>Natural disasters</li>
        <li>Government restrictions</li>
        <li>Logistics issues</li>
      </ul>
      <p>Risk transfers to customer upon delivery.</p>

      <h5>6. Product Information</h5>
      <ul>
        <li>Colors may vary due to screen differences</li>
        <li>Minor manufacturing variations may occur</li>
        <li>Packaging may change without notice</li>
      </ul>

      <h5>7. Intellectual Property</h5>
      <p>
        All branding, logos, designs, images, and content are owned by NX Sports
        and protected under applicable laws.
      </p>

      <h5>8. Acceptable Use</h5>
      <ul>
        <li>No illegal activity</li>
        <li>No unauthorized access attempts</li>
        <li>No malware or harmful code</li>
        <li>No fraud or misuse</li>
      </ul>

      <h5>9. Third-Party Services</h5>
      <p>
        We are not responsible for third-party websites, payments, or services.
      </p>

      <h5>10. Privacy</h5>
      <p>
        Your use is also governed by our Privacy Policy.
      </p>

      <h5>11. Disclaimer</h5>
      <p>
        All services are provided on an “AS IS” basis without warranties of any kind.
      </p>

      <h5>12. Limitation of Liability</h5>
      <p>
        NX Sports is not liable for indirect or consequential damages.
        Maximum liability is limited to order value.
      </p>

      <h5>13. Indemnification</h5>
      <p>
        You agree to hold NX Sports harmless from claims arising from misuse or violation of terms.
      </p>

      <h5>14. Termination</h5>
      <p>
        We may suspend or terminate access for violations or legal reasons.
      </p>

      <h5>15. Governing Law</h5>
      <p>
        Governed by laws of India. Jurisdiction: Mumbai, Maharashtra.
      </p>

      <h5>16. Changes</h5>
      <p>
        We may update these Terms at any time. Continued use means acceptance.
      </p>

      <h5>17. Contact</h5>
      <p>📧 nxsportsgearofficial@gmail.com</p>
      <p>📍 Mumbai, Maharashtra, India</p>
    </>
  ),
},

  privacy: {
  title: "Privacy Policy",
  content: (
    <>
      <p>
        NX Sports Gear Private Ltd. (“NX Sports”, “we”, “our”, or “us”) respects your privacy
        and is committed to protecting your personal information.
      </p>

      <p>
        This Privacy Policy explains how we collect, use, store, process, and disclose your data
        when you use our website, app, or services.
      </p>

      <h5>1. Information We Collect</h5>

      <h6>Personal Information</h6>
      <ul>
        <li>Full Name</li>
        <li>Email Address</li>
        <li>Mobile Number</li>
        <li>Shipping & Billing Address</li>
        <li>Date of Birth (if provided)</li>
        <li>Account Credentials</li>
      </ul>

      <h6>Payment Information</h6>
      <p>
        Payments are processed through secure third-party gateways.
        We do not store card details, CVV, UPI PIN, or banking credentials.
      </p>

      <h6>Order Information</h6>
      <ul>
        <li>Purchase History</li>
        <li>Order Details</li>
        <li>Product Preferences</li>
        <li>Delivery Information</li>
        <li>Customer Support Requests</li>
      </ul>

      <h6>Device & Technical Information</h6>
      <ul>
        <li>IP Address</li>
        <li>Browser Type</li>
        <li>Device Information</li>
        <li>Operating System</li>
        <li>Location Data (if allowed)</li>
        <li>Website Usage Data</li>
      </ul>

      <h5>2. How We Use Your Information</h5>
      <ul>
        <li>Process and fulfill orders</li>
        <li>Deliver products</li>
        <li>Customer support</li>
        <li>Fraud prevention</li>
        <li>Improve user experience</li>
        <li>Send order updates and promotions</li>
      </ul>

      <h5>3. Cookies</h5>
      <p>
        We use cookies to improve performance, analytics, and personalization.
        You can disable cookies in browser settings, but some features may not work properly.
      </p>

      <h5>4. Sharing of Information</h5>
      <p>We do not sell your personal data.</p>

      <ul>
        <li>Payment gateways</li>
        <li>Shipping partners</li>
        <li>Hosting providers</li>
        <li>Analytics tools</li>
      </ul>

      <p>
        We may also share data if required by law or in case of business transfer.
      </p>

      <h5>5. Data Security</h5>
      <p>
        We use reasonable security measures, but no system is 100% secure.
      </p>

      <h5>6. Data Retention</h5>
      <p>
        Data is stored only as long as required for orders, legal compliance, and business needs.
      </p>

      <h5>7. Your Rights</h5>
      <ul>
        <li>Access your data</li>
        <li>Correct information</li>
        <li>Request deletion</li>
        <li>Opt-out of marketing</li>
      </ul>

      <h5>8. Third-Party Services</h5>
      <p>
        We are not responsible for third-party websites or services.
      </p>

      <h5>9. Children’s Privacy</h5>
      <p>
        Our services are not intended for users under 18 years of age.
      </p>

      <h5>10. International Transfers</h5>
      <p>
        Data may be processed outside India with proper safeguards.
      </p>

      <h5>11. Marketing</h5>
      <p>
        You may receive order updates, offers, and promotions.
        You can unsubscribe anytime.
      </p>

      <h5>12. Changes</h5>
      <p>
        We may update this policy anytime. Continued use means acceptance.
      </p>

      <h5>13. Contact</h5>
      <p>📧 nxsportsgearofficial@gmail.com</p>
      <p>📍 Mumbai, Maharashtra, India</p>
    </>
  ),
}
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