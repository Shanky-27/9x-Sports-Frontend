"use client";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { useState } from "react";
import FooterModal from "./FooterModal";
export default function Footer() {
  const [modalType, setModalType] = useState<string | null>(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  return (
    <footer className="footer">

      {/* TOP */}
      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-brand">

          <img
            className="footer-logo-img"
            src="/ll.png"
            alt="9X Sports"
          />

          <p>
  NX is a performance-driven sports brand built for athletes who strive for excellence.</p>
  
  <p>
  Born in India and designed for the world, NX combines quality, innovation, and style to create sports gear that helps you train harder, perform better, and push beyond your limits.
</p>

          <div className="social-row">
            {/*<a href="#" className="social-link" title="Instagram">IG</a>
            <a href="#" className="social-link" title="Facebook">FB</a>
            <a href="#" className="social-link" title="YouTube">YT</a>
            <a href="#" className="social-link" title="Twitter / X">X</a> */}
          
<a href="https://www.instagram.com/nxsportsgear?gwpx=MXNyeGxjZjdjOXVtOA==" className="social-link" title="Instagram">
  <FaInstagram />
</a>

<a href="https://www.facebook.com/share/1JAcL2QtUP/?mibextid=wwXIfr" className="social-link" title="Facebook">
  <FaFacebookF />
</a>

<a href="https://www.youtube.com/@NXSportsGearOfficial" className="social-link" title="YouTube">
  <FaYoutube />
</a>
          </div>

        </div>

        {/* SHOP */}
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><a href="#products-section">Football Boots</a></li>
            {/* <li><a href="#">Footballs</a></li>
            <li><a href="#">Jerseys & Kits</a></li>
            <li><a href="#">GK Gloves</a></li>
            <li><a href="#">Shin Guards</a></li>
            <li><a href="#">Accessories</a></li> */}
          </ul>
        </div>

        {/* HELP */}
        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            <li><a href="/my-orders">Track Order</a></li>
            {/* <li><a href="#">Returns & Exchanges</a></li> */}
            <li> <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      setShowSizeGuide(true);
    }}
  >Sizing Guide</a></li>
            <li><a href="#support-section">FAQ</a></li>
            {/* <li><a href="#">Contact Us</a></li>
            <li><a href="#">Shipping Info</a></li> */}
          </ul>
        </div>

        {/* COMPANY */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#"  onClick={() => setModalType("about")}>About Us</a></li>
            {/* <li><a href="#">Authenticity Guarantee</a></li>
            <li><a href="#">Brand Partners</a></li>
            <li><a href="#">Careers</a></li> */}
            <li><a href="#" onClick={() => setModalType("privacy")}  >Privacy Policy</a></li>
            <li><a href="#" onClick={() => setModalType("terms")} >Terms of Service</a></li>
          </ul>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 NX SPORTS GEAR PRIVATE LIMITED. All rights reserved.</p>
        <p>Designed for champions who demand the best.</p>
      </div>
<FooterModal
  type={modalType}
  onClose={() => setModalType(null)}
/>
{showSizeGuide && (
        <div
          className="size-guide-overlay"
          onClick={() => setShowSizeGuide(false)}
        >
          <div
            className="size-guide-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Football boot size guide"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="size-guide-header">
              <h3>Size Guide</h3>

              <button
                type="button"
                className="size-guide-close"
                onClick={() => setShowSizeGuide(false)}
                aria-label="Close size guide"
              >
                ✕
              </button>
            </div>

            <img
              className="size-guide-image"
              src="/nx-size-chart.jpeg"
              alt="Football boot size chart"
            />
          </div>
        </div>
      )}
    </footer>
  );
}