"use client";

const toggleFaq = (el: HTMLButtonElement) => {
  const item = el.parentElement;
  if (!item) return;
  item.classList.toggle("open");
};

export default function FAQ() {
  return (
    <section className="faq-section section" id="support-section">
      <div className="container">
        
        <div className="section-header reveal in">
          <p className="eyebrow">Support</p>
          <h2
            className="display-md"
            style={{ marginTop: "10px", color: "var(--c-chrome-hi)" }}
          >
            Help Centre
          </h2>
        </div>

        <div className="faq-grid">

          <div className="faq-list reveal in">

  <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      What needs to be added on announcement bar?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      Yet to be decided and will be done later.
    </div>
  </div>

  <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      What offer code should be applied?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      NXELITE
    </div>
  </div>

  <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      How long does delivery take?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      Orders are typically delivered within 3–7 business days across India, depending on your location and courier service availability.  
      <br />
      Once your order has been dispatched, you will receive a tracking number to monitor your shipment in real time.
      <br />
      Thank you for choosing NX. We look forward to delivering your order as quickly as possible.
    </div>
  </div>

  <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      Are all products 100% authentic?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      Yes, absolutely. Every NX product is 100% authentic, sourced and manufactured under strict quality standards.
      We ensure genuine performance, durability, and reliability in every product.
    </div>
  </div>

  <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      Do you offer returns, refunds, or replacements?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      Returns and refunds are not available. However, we do offer replacements if:
      <br />
      • Product is damaged during transit<br />
      • Wrong item is delivered<br />
      To qualify, clear photo or video proof must be shared within 1 hour of delivery.
      Once verified, a replacement will be arranged.
    </div>
  </div>

  <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      How do I track my order?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      Once your order is shipped, tracking details will be available in the Track Order section or shared via email/WhatsApp.  
      You can use it to check real-time delivery status.
    </div>
  </div>

  <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      Is Cash on Delivery available?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      No, Cash on Delivery (COD) is not available.  
      All orders must be prepaid using secure payment methods on the NX website.
    </div>
  </div>

</div>

          <div className="faq-contact-card reveal reveal-delay-2 in">
            <p className="eyebrow">Get in touch</p>
            <h3>Still need help?</h3>

            <p className="body-sm" style={{ marginTop: "8px" }}>
              Support team available 7 days a week, 9AM–9PM IST.
            </p>

            <div className="contact-options">
{/* 
              <div className="contact-option">
                <div className="contact-icon">💬</div>
                <div>
                  <div className="contact-label">WhatsApp</div>
                  <div className="contact-sub">Fastest response</div>
                </div>
              </div> */}

              <div className="contact-option">
                <div className="contact-icon">📧</div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-sub">nxsportsgearofficial@gmail.com</div>
                </div>
              </div>

              <div className="contact-option">
                <div className="contact-icon">📸</div>
                <div>
                  <div className="contact-label">Instagram</div>
                  <div className="contact-sub">@9xsportsofficial</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}