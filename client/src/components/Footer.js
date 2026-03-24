import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Connect with Me</h3>
          <div className="social-links">
            <a href="https://github.com/rohiit0001" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/rohit-agarwal01" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>Email: 2004rohitvishu@gmail.com</p>
          <p>Phone: +91 9521757508</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} My Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
