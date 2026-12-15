import { useState } from 'react';
import { FiMenu, FiShoppingBag, FiX } from 'react-icons/fi';

export default function Navbar({ cartCount, onCart, onSignIn }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="MELT home" onClick={closeMenu}>
        melt<span>.</span>
      </a>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#flavours" onClick={closeMenu}>Our flavours</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#about" onClick={closeMenu}>Our story</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <div className="header-actions">
        <button className="signin-link" type="button" onClick={onSignIn}>Sign in</button>
        <button
          className="bag-button"
          type="button"
          onClick={onCart}
          aria-label={`Open bag, ${cartCount} items`}
        >
          <FiShoppingBag aria-hidden="true" />
          <span>Bag</span>
          <b>{cartCount}</b>
        </button>
      </div>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>
    </header>
  );
}
