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
    about: {
    title: "About Us",
    content: (
      <>
        <p>
          NX is an Indian football brand built on a commitment to excellence.
          Our mission is to provide footballers with premium gear that combines
          performance, durability, and comfort, helping them perform with confidence
          at every level of the game.
        </p>

        <p>
          We believe that great players deserve equipment they can trust.
          That’s why every NX product is designed with a focus on quality, innovation,
          and reliability to meet the demands of modern football.
        </p>

        <p>
          More than just a brand, NX represents ambition, dedication, and the relentless
          pursuit of excellence on and off the pitch.
        </p>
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