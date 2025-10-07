import React from 'react';
import '../styles/footer.css';

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-left">
        <p>&copy; 2025 Your Website Name</p>
      </div>
      <div className="footer-center">
        <ul className="footer-links">
          <li><a href="/about">About Us</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/privacy">Privacy Policy</a></li>
        </ul>
      </div>
      <div className="footer-right">
        <p>Follow us:</p>
        <a href="https://facebook.com" className="social-link">Facebook</a>
        <a href="https://twitter.com" className="social-link">Twitter</a>
        <a href="https://instagram.com" className="social-link">Instagram</a>
      </div>
    </div>
  );
};

export default Footer;
