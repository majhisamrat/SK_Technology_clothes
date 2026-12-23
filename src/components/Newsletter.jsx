import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    // Send email to company email
    try {
      // In production, this would call your backend API
      console.log('Newsletter signup email:', email);
      // Email would be sent to: sktechnologiesco@gmail.com
    } catch (error) {
      console.error('Newsletter submission error:', error);
    }
    
    setIsSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <section className="section-newsletter" id="newsletter">
      <div className="section-container">
        <div className="newsletter-card">
          <div className="section-eyebrow">
            <span>STAY UPDATED</span>
            <span className="eyebrow-divider"></span>
            <span>NEW COLLECTIONS</span>
          </div>

          <h2 className="newsletter-title">Subscribe to SK Technology</h2>
          <p className="newsletter-subtitle">
            Get updates on new custom jacket collections, exclusive offers, and special promotions. We'll send seasonal updates and new arrivals directly to your inbox.
          </p>

          {isSubmitted ? (
            <div className="newsletter-success">
              <span className="success-icon">✓</span>
              <span>Thank you for subscribing! We'll keep you updated with new arrivals and exclusive offers.</span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <div className="newsletter-input-group">
                <input
                  type="email"
                  required
                  className="newsletter-input"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="newsletter-submit-btn">
                  <span>Subscribe</span>
                  <span className="arrow-icon">→</span>
                </button>
              </div>
              <span className="newsletter-disclaimer">
                We respect your privacy. Unsubscribe anytime. No spam, just updates about new collections.
              </span>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
