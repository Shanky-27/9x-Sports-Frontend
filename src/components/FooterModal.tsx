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
      <p><strong>Effective Date:</strong> 22 June 2026</p>

      <p>
        NX Sports Gear Private Ltd. (“NX Sports”, “we”, “our”, or “us”)
        respects your privacy and is committed to protecting your personal
        information.
      </p>

      <p>
        This Privacy Policy explains how we collect, use, store, process, and
        disclose your information when you access our website, mobile
        applications, products, and services.
      </p>

      <p>
        By using NX Sports services, you consent to the collection and use of
        your information in accordance with this Privacy Policy.
      </p>

      <h5>1. Information We Collect</h5>

      <p><strong>Personal Information</strong></p>
      <ul>
        <li>Full Name</li>
        <li>Email Address</li>
        <li>Mobile Number</li>
        <li>Shipping Address</li>
        <li>Billing Address</li>
        <li>Date of Birth (if voluntarily provided)</li>
        <li>Account Credentials</li>
      </ul>

      <p><strong>Payment Information</strong></p>
      <p>
        Payments are processed through secure third-party payment gateways.
        NX Sports does not store complete debit card, credit card, UPI PIN,
        CVV, or banking credentials on its servers.
      </p>

      <p><strong>Order Information</strong></p>
      <ul>
        <li>Purchase History</li>
        <li>Order Details</li>
        <li>Product Preferences</li>
        <li>Delivery Information</li>
        <li>Customer Support Requests</li>
      </ul>

      <p><strong>Device & Technical Information</strong></p>
      <ul>
        <li>IP Address</li>
        <li>Browser Type</li>
        <li>Device Information</li>
        <li>Operating System</li>
        <li>Location Data (where permitted)</li>
        <li>Website Usage Data</li>
      </ul>

      <h5>2. How We Use Your Information</h5>
      <ul>
        <li>Process and fulfill orders.</li>
        <li>Deliver products and services.</li>
        <li>Verify transactions.</li>
        <li>Provide customer support.</li>
        <li>Improve our products and website experience.</li>
        <li>Prevent fraud and unauthorized activities.</li>
        <li>Send order updates and service communications.</li>
        <li>
          Send promotional offers and marketing communications (where permitted
          by law).
        </li>
      </ul>

      <h5>3. Cookies and Tracking Technologies</h5>
      <p>NX Sports uses cookies and similar technologies to:</p>
      <ul>
        <li>Remember user preferences.</li>
        <li>Improve website functionality.</li>
        <li>Analyze website traffic.</li>
        <li>Enhance user experience.</li>
        <li>Personalize content and promotions.</li>
      </ul>

      <p>
        You may disable cookies through your browser settings; however,
        certain features of our website may not function properly.
      </p>

      <h5>4. Sharing of Information</h5>

      <p>NX Sports does not sell your personal information.</p>

      <p><strong>We may share information with:</strong></p>

      <p><strong>Service Providers</strong></p>
      <ul>
        <li>Payment Gateway Providers</li>
        <li>Logistics and Shipping Partners</li>
        <li>Cloud Hosting Providers</li>
        <li>Customer Support Providers</li>
        <li>Marketing and Analytics Providers</li>
      </ul>

      <p><strong>Legal Compliance</strong></p>
      <ul>
        <li>Comply with applicable laws.</li>
        <li>Respond to court orders or government requests.</li>
        <li>
          Protect the rights, safety, and security of NX Sports, customers,
          or the public.
        </li>
        <li>Prevent fraud or cybercrime.</li>
      </ul>

      <p><strong>Business Transfers</strong></p>
      <p>
        If NX Sports undergoes a merger, acquisition, restructuring, or sale
        of assets, customer information may be transferred as part of the
        transaction.
      </p>

      <h5>5. Data Security</h5>
      <p>
        NX Sports implements commercially reasonable security measures to
        protect personal information from:
      </p>
      <ul>
        <li>Unauthorized access.</li>
        <li>Misuse.</li>
        <li>Loss.</li>
        <li>Alteration.</li>
        <li>Disclosure.</li>
      </ul>

      <p>
        While we strive to protect your information, no online transmission or
        storage system can be guaranteed to be 100% secure.
      </p>

      <h5>6. Data Retention</h5>
      <p>We retain personal information only for as long as necessary to:</p>
      <ul>
        <li>Fulfill orders.</li>
        <li>Comply with legal obligations.</li>
        <li>Resolve disputes.</li>
        <li>Enforce agreements.</li>
        <li>Maintain business records.</li>
      </ul>

      <p>
        After retention periods expire, information may be securely deleted or
        anonymized.
      </p>

      <h5>7. Your Rights</h5>
      <p>Subject to applicable laws, you may have the right to:</p>
      <ul>
        <li>Access your personal information.</li>
        <li>Correct inaccurate information.</li>
        <li>Request deletion of information.</li>
        <li>Withdraw marketing consent.</li>
        <li>Request information regarding how your data is processed.</li>
      </ul>

      <p>
        To exercise these rights, contact us using the details provided below.
      </p>

      <h5>8. Third-Party Services</h5>
      <p>
        Our website may contain links to third-party websites, applications,
        or services.
      </p>

      <p>NX Sports is not responsible for:</p>
      <ul>
        <li>Third-party privacy practices.</li>
        <li>Third-party content.</li>
        <li>Third-party security measures.</li>
      </ul>

      <p>
        Users should review the privacy policies of such third parties before
        providing personal information.
      </p>

      <h5>9. Children’s Privacy</h5>
      <p>
        NX Sports services are not intended for individuals under 18 years of
        age.
      </p>

      <p>
        We do not knowingly collect personal information from minors without
        parental or guardian consent.
      </p>

      <p>
        If we become aware that such information has been collected
        inadvertently, we will take reasonable steps to delete it.
      </p>

      <h5>10. International Data Transfers</h5>
      <p>
        Where necessary, personal information may be processed or stored by
        trusted service providers located outside India.
      </p>

      <p>
        NX Sports will take reasonable measures to ensure that such transfers
        comply with applicable laws and maintain appropriate safeguards.
      </p>

      <h5>11. Marketing Communications</h5>
      <p>Users may receive:</p>
      <ul>
        <li>Order updates.</li>
        <li>Service notifications.</li>
        <li>Promotional offers.</li>
        <li>Product announcements.</li>
      </ul>

      <p>
        You may unsubscribe from marketing communications at any time using
        the unsubscribe link provided in emails or by contacting us directly.
      </p>

      <h5>12. Changes to This Privacy Policy</h5>
      <p>
        NX Sports may update this Privacy Policy from time to time.
      </p>

      <p>
        Updated versions will be posted on this page with a revised Effective
        Date.
      </p>

      <p>
        Continued use of our services after changes become effective
        constitutes acceptance of the revised policy.
      </p>

      <h5>13. Contact Us</h5>
      <p><strong>NX Sports Gear Private Ltd.</strong></p>
      <p>📧 Email: nxsportsgearofficial@gmail.com</p>
      <p>🌐 Website: Official Website Coming Soon</p>
      <p>📍 Mumbai, Maharashtra, India</p>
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