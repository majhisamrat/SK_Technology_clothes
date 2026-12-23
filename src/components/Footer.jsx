import React, { useState } from 'react';
import { CONTENT } from '../data/content.js';
import { useCurrency } from '../context/CurrencyContext.jsx';

export default function Footer({ onOpen3DModal }) {
  const { currency, changeCurrency, currencies, formatPrice } = useCurrency();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <footer className="site-footer" id="site-footer">
      <div className="section-container">
        {/* Top Brand Banner & Newsletter Offer */}
        <div className="footer-top-row">
          <div className="footer-brand-lockup">
            <h2 className="footer-logo">SK TECHNOLOGY</h2>
            <span className="footer-sub-logo">CUSTOM JACKET MARKETPLACE</span>
            <p className="footer-brand-blurb">
              A modern digital platform for custom tailored jackets. Engineered solutions for bespoke outerwear. Quality craftsmanship delivered to collectors worldwide.
            </p>
          </div>

          {/* Footer Quick Newsletter Box */}
          <div className="footer-newsletter-wrap">
            <span className="footer-perk-tag">NEWSLETTER SIGNUP</span>
            <h4 className="footer-newsletter-headline">Stay Updated with New Arrivals</h4>
            <p className="footer-newsletter-desc">
              Subscribe to receive updates about new custom jacket collections, exclusive offers, and special promotions from SK Technology.
            </p>
            {subscribed ? (
              <div className="footer-newsletter-success">
                ✓ Thank you for subscribing! You'll receive updates from SK Technology soon.
              </div>
            ) : (
              <form className="footer-newsletter-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  className="footer-email-input"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button type="submit" className="footer-submit-btn">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Links Multi-Column E-Commerce Grid */}
        <div className="footer-columns-grid">
          {/* Col 1: Shop Outerwear - Curated to Main Silhouette Categories */}
          <div className="footer-col">
            <h4 className="footer-col-title">Shop Outerwear</h4>
            <ul className="footer-links-list">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onOpen3DModal(CONTENT.suedeProducts[0])}
                  title="Explore Suede Jackets in 360°"
                >
                  Suede Jackets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onOpen3DModal(CONTENT.newProducts.find(p => p.category === 'Varsity') || CONTENT.newProducts[3])}
                  title="Explore Varsity Jackets in 360°"
                >
                  Varsity Jackets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onOpen3DModal(CONTENT.newProducts.find(p => p.category === 'Puffer') || CONTENT.newProducts[0])}
                  title="Explore Puffer Jackets in 360°"
                >
                  Puffer Jackets
                </button>
              </li>
              <li>
                <a href="#/collection" className="footer-link">
                  View All Silhouettes →
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: Customer Care */}
          <div className="footer-col">
            <h4 className="footer-col-title">Customer Care</h4>
            <ul className="footer-links-list">
              <li><a href="#/account" className="footer-link">Client Account & Order History</a></li>
              <li><a href="#/checkout" className="footer-link">Payment Methods, UPI & SSL Security</a></li>
              <li><a href="#faq" className="footer-link">Order Tracking & Dispatch Status</a></li>
              <li><a href="#faq" className="footer-link">Worldwide Shipping Rates & Times</a></li>
              <li><a href="#faq" className="footer-link">30-Day Returns & Size Exchanges</a></li>
              <li><a href="#bespoke" className="footer-link">Tailored Proportions & Fit Guide</a></li>
              <li><a href="#faq" className="footer-link">Frequently Asked Questions (FAQ)</a></li>
            </ul>
          </div>

          {/* Col 3: The Atelier */}
          <div className="footer-col">
            <h4 className="footer-col-title">The Atelier</h4>
            <ul className="footer-links-list">
              <li><a href="#story" className="footer-link">Our Heritage Since 1974</a></li>
              <li><a href="#materials" className="footer-link">Tuscan Tanneries & Velour Nap</a></li>
              <li><a href="#craftsmanship" className="footer-link">Bespoke Anatomy & Hand Welt Stitching</a></li>
              <li><a href="#lookbook" className="footer-link">Autumn / Winter Editorial Lookbook</a></li>
              <li><a href="#reviews" className="footer-link">Client Reviews & Press Accolades</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact Us</h4>
            <ul className="footer-links-list">
              <li className="footer-contact-item">
                <strong>Address:</strong><br />
                C2/3F, BG Block, ONE Rajarhat<br />
                Newtown, West Bengal 700156<br />
                India
              </li>
              <li className="footer-contact-item">
                <strong>Phone:</strong><br />
                <a href="tel:+919163112121" className="footer-link">+91 9163112121</a>
              </li>
              <li className="footer-contact-item">
                <strong>Email:</strong><br />
                <a href="mailto:sktechnologiesco@gmail.com" className="footer-link">sktechnologiesco@gmail.com</a>
              </li>
            </ul>
            <div className="footer-currency-picker">
              <span className="currency-label">Store Currency:</span>
              <select
                className="currency-select"
                value={currency}
                onChange={(e) => changeCurrency(e.target.value)}
                aria-label="Select store currency"
              >
                {Object.values(currencies).map((curr) => (
                  <option key={curr.code} value={curr.code} className="currency-option">
                    {curr.flag} {curr.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Payment Methods & Trust Guarantees */}
        <div className="footer-middle-trust-row">
          <div className="footer-trust-chips">
            <span className="trust-chip-item">
              <span className="icon">✓</span> 100% Certified Italian Lambskin
            </span>
            <span className="trust-chip-item">
              <span className="icon">✓</span> Duties & Taxes Prepaid (DDP)
            </span>
            <span className="trust-chip-item">
              <span className="icon">✓</span> 30-Day Complimentary In-Home Trial
            </span>
            <span className="trust-chip-item">
              <span className="icon">✓</span> Lifetime Hardware & Stitch Warranty
            </span>
          </div>

          <div className="footer-payment-methods">
            <span className="payment-label">Guaranteed Safe & Secure Checkout:</span>
            <div className="payment-badges-row">
              <span className="pay-badge" title="Apple Pay">Apple Pay</span>
              <span className="pay-badge" title="Google Pay">Google Pay</span>
              <span className="pay-badge" title="Visa">VISA</span>
              <span className="pay-badge" title="Mastercard">Mastercard</span>
              <span className="pay-badge" title="American Express">AMEX</span>
              <span className="pay-badge" title="PayPal">PayPal</span>
              <span className="pay-badge" title="Klarna">Klarna (4x)</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="footer-bottom-bar">
          <div className="footer-copy">
            © {new Date().getFullYear()} SK Technology. All rights reserved. 256-Bit SSL Encrypted Checkout. Custom Jackets Platform.
          </div>

          <div className="footer-bottom-links">
            <a href="#faq" className="footer-legal-link">Privacy Policy</a>
            <span className="link-dot">·</span>
            <a href="#faq" className="footer-legal-link">Terms of Sale</a>
            <span className="link-dot">·</span>
            <a href="#faq" className="footer-legal-link">Returns & Refunds Policy</a>
            <span className="link-dot">·</span>
            <a href="#faq" className="footer-legal-link">Cookie Preferences</a>
            <span className="link-dot">·</span>
            <a href="#faq" className="footer-legal-link">Accessibility Statement</a>
          </div>

          <div className="footer-scroll-top-wrap">
            <button className="footer-back-to-top" onClick={scrollToTop} aria-label="Back to top">
              <span>Back to Top</span>
              <span className="arrow-up">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
