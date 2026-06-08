import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="container">
      <nav className="header-nav">
        
      
        <div className="logo">
          <img 
            src={menuOpen ? "/images/logo-bookmark-white.svg" : "/images/logo-bookmark.svg"} 
            alt="Bookmark Logo" 
            className="logo-img"
          />
        </div>

        {/* Right Side: Desktop Menu */}
        <ul className="desktop-menu">
          <li><a href="#features" className="nav-link">Features</a></li>
          <li><a href="#pricing" className="nav-link">Pricing</a></li>
          <li><a href="#contact" className="nav-link">Contact</a></li>
          <li><a href="#" className="btn btn-login">Login</a></li>
        </ul>

        
        <button className="hamburger-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <img 
            src={menuOpen ? "/images/icon-close.svg" : "/images/icon-hamburger.svg"} 
            alt="Toggle Menu" 
          />
        </button>
      </nav>

      
      {menuOpen && (
        <div className="mobile-overlay">
          <ul className="mobile-links">
            <li className="mobile-item">
              <a href="#features" className="mobile-link" onClick={() => setMenuOpen(false)}>Features</a>
            </li>
            <li className="mobile-item">
              <a href="#pricing" className="mobile-link" onClick={() => setMenuOpen(false)}>Pricing</a>
            </li>
            <li className="mobile-item mobile-item-last">
              <a href="#contact" className="mobile-link" onClick={() => setMenuOpen(false)}>Contact</a>
            </li>
            <li>
              <a href="#" className="btn btn-mobile-login">Login</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
