import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Regular expression syntax checking for a valid email format structure
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError(true);
    } else {
      setError(false);
      alert('Subscription Successful! Welcome aboard.');
      setEmail('');
    }
  };

  return (
    <footer>
      {/* Upper Section: Newsletter Form Component */}
      <section id="contact" className="newsletter-section">
        <span>35,000+ Already Joined</span>
        <h2>Stay up-to-date with what we're doing</h2>

        <form className="newsletter-form" onSubmit={handleFormSubmit} noValidate>
          <div className={`input-container ${error ? 'error-active' : ''}`}>
            <input 
              type="email" 
              className="newsletter-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(false); // Instantly clears error lines when you start typing again
              }}
            />
            {error && <span className="error-bubble">Whoops, make sure it's an email</span>}
          </div>

          <button type="submit" className="btn btn-submit">Contact Us</button>
        </form>
      </section>

      {/* Lower Section: Navigation Links & Brand Meta Marks */}
      <div className="footer-bar">
        <div className="container footer-container">
          
          <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
            {/* White variant SVG icon path matching design guidelines */}
            <img src="/images/logo-bookmark-white.svg" alt="Bookmark Logo" />
          </div>

          <ul className="footer-links">
            <li><a href="#features" className="footer-link">Features</a></li>
            <li><a href="#pricing" className="footer-link">Pricing</a></li>
            <li><a href="#contact" className="footer-link">Contact</a></li>
          </ul>

        </div>
      </div>
    </footer>
  );
}
