"use client";

const toggleFaq = (el: HTMLButtonElement) => {
  const item = el.parentElement;
  if (!item) return;

  const answer = item.querySelector(".faq-answer") as HTMLElement | null;
  if (!answer) return;

  const isOpen = item.classList.toggle("open");

  if (isOpen) {
    answer.style.maxHeight = `${answer.scrollHeight}px`;
  } else {
    answer.style.maxHeight = "0px";
  }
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

  {/* <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      What needs to be added on announcement bar?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      Yet to be decided and will be done later.
    </div>
  </div> */}

  {/* <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      What offer code should be applied?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      NXELITE
    </div>
  </div> */}

  <div className="faq-item">
    <button className="faq-question" onClick={(e) => toggleFaq(e.currentTarget)}>
      How long does delivery take?
      <span className="faq-toggle">+</span>
    </button>
    <div className="faq-answer">
      Orders are typically delivered within 3–7 business days across India, depending on your location and courier service availability.  
      Once your order has been dispatched, you will receive a tracking number to monitor your shipment in real time.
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
  <button
    className="faq-question"
    onClick={(e) => toggleFaq(e.currentTarget)}
  >
    Do you offer returns, refunds, or replacements?
    <span className="faq-toggle">+</span>
  </button>

  <div className="faq-answer">
    <p>
      All NX Sports products are carefully inspected before dispatch
      to ensure they meet our quality standards.
    </p>

    <p>
      As each order is processed with care, we do not offer returns
      or refunds for changes of mind, incorrect size selection, or
      personal preference.
    </p>

    <h4 className="faq-subheading">Replacement Policy</h4>

    <ul className="faq-policy-list">
      <li>
        If you receive a damaged, defective, or incorrect item,
        please contact our support team within 48 hours of delivery,
        along with clear photographs or an unboxing video showing
        the issue.
      </li>

      <li>
        Once your claim has been reviewed and verified, an eligible
        replacement will be arranged.
      </li>

      <li>
        Products must remain unused and in their original packaging,
        wherever applicable. All replacement requests are subject
        to verification and applicable consumer rights.
      </li>
    </ul>

    <p className="faq-policy-footer">
      Our commitment is simple: quality products, transparent
      policies, and support when it matters.
    </p>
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
      Currently, we accept prepaid orders only. You can securely complete your purchase using the payment options available at checkout.
    Once your order is confirmed, we’ll keep you informed with delivery updates so you can track your order every step of the way.
NX Sports — Quality in Every Detail.
    </div>
  </div>

</div>

          <div className="faq-contact-card reveal reveal-delay-2 in">
            <p className="eyebrow">Get in touch</p>
            <h3>Still need help?</h3>
{/* 
            <p className="body-sm" style={{ marginTop: "8px" }}>
              Support team available 7 days a week, 9AM–9PM IST.
            </p> */}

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
                    <a
    href="mailto:nxsportsgearofficial@gmail.com?subject=Support%20Request%20-%20NX%20Sports"
    className="contact-link"
    style={{ textDecoration: "none", color: "inherit" }}
  >
                  <div className="contact-label">Email</div>
                  <div className="contact-sub">nxsportsgearofficial@gmail.com</div>
   </a>             </div>
              </div>

              <div className="contact-option">
                <div className="contact-icon">📸</div>
                <div> <a href="https://www.instagram.com/nxsportsgear?gwpx=MXNyeGxjZjdjOXVtOA==">
                  <div className="contact-label">Instagram</div>
                  <div className="contact-sub">@9xsportsofficial</div>
                </a></div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}