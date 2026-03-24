import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

function Navigation({ scrolled }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const handleResumeDownload = () => {
    // Download resume file
    const link = document.createElement('a');
    link.href = '/rohit cv.pdf'; // Resume file in public folder
    link.download = 'rohit cv.pdf';
    link.click();
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">{'<'}</span>
          Portfolio
          <span className="logo-icon">{'>'}</span>
        </Link>

        <button 
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/projects" className="nav-link" onClick={() => setMenuOpen(false)}>
              Projects
            </Link>
          </li>
          <li className="nav-item dropdown">
            <span className="nav-link">More ▼</span>
            <ul className="dropdown-menu">
              <li>
                <Link to="/certifications" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Certifications
                </Link>
              </li>
              <li>
                <Link to="/hackathons" className="nav-link" onClick={() => setMenuOpen(false)}>
                  Hackathons
                </Link>
              </li>
            </ul>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </li>
          <li className="nav-item">
            <button className="resume-btn" onClick={handleResumeDownload}>
              📄 Resume
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
