import { useState } from 'react';
import { FiArrowRight, FiCheck, FiChevronDown, FiInstagram } from 'react-icons/fi';
import { CONTACT_EMAIL } from '@/data/flavors';

export default function Footer({ onSignIn }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const submitNewsletter = (event) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="wordmark" href="#home">melt<span>.</span></a>
          <p>Life's too short<br />for boring ice cream.</p>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="social-link"
            aria-label="MELT on Instagram"
          >
            <FiInstagram />
          </a>
        </div>
        <div className="footer-column">
          <h3>FIND YOUR MELT</h3>
          <a href="#flavours">Our flavours</a>
          <a href="#experience">How we make it</a>
          <a href="#about">Our story</a>
          <a href="#contact">Find a scoop shop</a>
        </div>
        <div className="footer-column">
          <h3>THE LITTLE THINGS</h3>
          <a href={`mailto:${CONTACT_EMAIL}`}>Get in touch</a>
          <button type="button" onClick={onSignIn}>Your MELT account</button>
          <a href="#contact">FAQs &amp; allergen info</a>
          <a href="#contact">Privacy &amp; cookies</a>
        </div>
        <div className="newsletter">
          <h3>A LITTLE JOY IN YOUR INBOX</h3>
          <p>New flavours, happy news, and the occasional excuse to eat ice cream.</p>
          {subscribed ? (
            <div className="newsletter-success" role="status">
              <FiCheck /> You're on the list. Talk soon!
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={submitNewsletter}>
              <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe to newsletter"><FiArrowRight /></button>
            </form>
          )}
          <small>By subscribing, you agree to our very nice privacy policy.</small>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MELT CREAMERY. MADE WITH FEELING.</span>
        <span>REAL SCOOPS. REAL GOOD.</span>
        <a href="#home">BACK TO TOP <FiChevronDown /></a>
      </div>
    </footer>
  );
}
