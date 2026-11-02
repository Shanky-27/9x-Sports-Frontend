"use client";
import { useState, useEffect } from "react";
const SALE_DURATION = 8 * 60 * 60 * 1000;
const SALE_END_KEY = "nxelite-sale-end-time";
export default function FlashSale() {
  const [timeLeft, setTimeLeft] = useState(0);
  const [initialized, setInitialized] = useState(false);
  const [copied, setCopied] = useState(false);

  // Initialize and run the 8-hour countdown

useEffect(() => {
  const NEW_SALE_END_KEY = "nxelite-sale-end-time-8h-v2";
  let endTime: number;

  try {
    const savedEndTime = localStorage.getItem(NEW_SALE_END_KEY);
    const savedTime = Number(savedEndTime);

    if (savedTime > Date.now()) {
      endTime = savedTime;
    } else {
      endTime = Date.now() + SALE_DURATION;
      localStorage.setItem(NEW_SALE_END_KEY, String(endTime));
    }
  } catch {
    endTime = Date.now() + SALE_DURATION;
  }

  const updateTimer = () => {
    const now = Date.now();

    if (now >= endTime) {
      endTime = now + SALE_DURATION;

      try {
        localStorage.setItem(NEW_SALE_END_KEY, String(endTime));
      } catch {
        // Continue without localStorage.
      }
    }

    setTimeLeft(endTime - now);
    setInitialized(true);
  };

  updateTimer();

  const interval = window.setInterval(updateTimer, 1000);

  return () => window.clearInterval(interval);
}, []);


  // Convert remaining milliseconds into hours, minutes, seconds
  const hours = Math.floor(timeLeft / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  const formatTime = (value: number) =>
    String(value).padStart(2, "0");

  // Copy coupon code
  async function copyCode() {
    try {
      await navigator.clipboard.writeText("NXELITE");
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="flash-section" id="offers-section">
      <div className="container">

        <div className="flash-card reveal in">

          {/* LEFT */}
          <div className="flash-left">

            <div className="flash-eyebrow">
              <span className="tag tag-red">● Live Sale</span>
            </div>

            <h2 className="flash-title">
              Up to <span>10%</span><br />Off Boots
            </h2>

            <p className="flash-desc">
             Experience premium performance. Get your NX Sports boots at an exclusive price for a limited time.
            </p>

            <div className="promo-display">
              <div className="promo-code-val">NXELITE</div>

              <button type="button"  className="promo-copy-btn" onClick={copyCode}>
                {copied ? "✓ Copied!":"Copy Code"}
              </button>
            </div>

            <a href="#products-section" className="btn-primary">
              <span>Shop Sale</span>
              <svg className="btn-arrow" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

          </div>

          {/* RIGHT */}
          {/* <div className="flash-right">

            <p className="flash-small" style={{ marginBottom: "12px" }}>
              Sale ends in
            </p>

            <div className="countdown-grid">
              <div className="cd-block">
                <div className="cd-num">
                  {initialized ? formatTime(hours) : "--"}
                </div>
                <div className="cd-label">HRS</div>
              </div>

              <div className="cd-block">
                <div className="cd-num">
                  {initialized ? formatTime(minutes) : "--"}
                </div>
                <div className="cd-label">MIN</div>
              </div>

              <div className="cd-block">
                <div className="cd-num">
                  {initialized ? formatTime(seconds) : "--"}
                </div>
                <div className="cd-label">SEC</div>
              </div>
            </div>

            <p className="flash-small" style={{ marginTop: "16px", textAlign: "center" }}>
              *Selected items. T&C apply.
            </p>

          </div> */}

        </div>

      </div>
    </section>
  );
}