import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">Yousef</h3>
            <p>Backend Developer specializing in Node.js and Express</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home"><i className="fas fa-home"></i> Home</a></li>
              <li><a href="#about"><i className="fas fa-user"></i> About</a></li>
              <li><a href="#projects"><i className="fas fa-folder-open"></i> Projects</a></li>
              <li><a href="#contact"><i className="fas fa-envelope"></i> Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-links">
              <a href="https://github.com/yousefaraby" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-github"></i> GitHub
              </a>
              <a href="https://www.linkedin.com/in/yousef-elaraby-965609302" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-linkedin"></i> LinkedIn
              </a>
              <a href="mailto:yousefaraby399@gmail.com" className="social-link">
                <i className="fas fa-envelope"></i> Email
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Yousef Abdallah. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
