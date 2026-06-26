"use client";

export default function ProcessStrip() {
  return (
    <section className="process-strip section-sm">
      <div className="container">

        <div className="process-grid reveal in">

          {/* CUSTOMER FIRST */}
          <div className="process-item">
            <div className="process-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div className="process-title">Customer First</div>
            <p className="process-desc">
              At NX, we’re committed to providing exceptional products and support,
              ensuring every player has the confidence to focus on their game.
            </p>
          </div>

          {/* PREMIUM QUALITY */}
          <div className="process-item">
            <div className="process-icon">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </div>
            <div className="process-title">Premium Quality</div>
            <p className="process-desc">
              Every NX product is crafted for performance, durability, and comfort,
              giving you gear you can rely on every time you step onto the pitch.
            </p>
          </div>

          {/* PERFORMANCE DRIVEN */}
          <div className="process-item">
            <div className="process-icon">
              <svg viewBox="0 0 24 24">
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
              </svg>
            </div>
            <div className="process-title">Performance Driven</div>
            <p className="process-desc">
              Designed for footballers who demand more, NX gear helps you train harder,
              play better, and perform at your highest level.
            </p>
          </div>

          {/* SECURE PAYMENTS */}
          <div className="process-item">
            <div className="process-icon">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </div>
            <div className="process-title">Secure Payments</div>
            <p className="process-desc">
              Shop with confidence through our secure checkout system.
              All transactions are protected for a safe shopping experience.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}