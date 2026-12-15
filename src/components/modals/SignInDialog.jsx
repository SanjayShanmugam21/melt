import { useState } from 'react';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { CONTACT_EMAIL } from '@/data/flavors';
import Modal from './Modal';

export default function SignInDialog({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=Sign-in%20request&body=${encodeURIComponent(
      `Please send a sign-in link to ${email}.`,
    )}`;
    setSubmitted(true);
  };

  return (
    <Modal title="Sign in to your MELT account" onClose={onClose} className="signin-modal">
      <p className="eyebrow"><span /> WELCOME BACK</p>
      <h2>Your MELT<br /><em>is waiting.</em></h2>
      {submitted ? (
        <div className="newsletter-success sign-in-success" role="status">
          <FiCheck /> A sign-in request is ready in your email app for {email}.
        </div>
      ) : (
        <form className="signin-form" onSubmit={handleSubmit}>
          <label htmlFor="signin-email">Email address</label>
          <input
            id="signin-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
          <button className="button button-dark" type="submit">
            Send me a sign-in link <FiArrowRight />
          </button>
          <p>No password, no fuss. We'll email you a secure sign-in link.</p>
        </form>
      )}
    </Modal>
  );
}
