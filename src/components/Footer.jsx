// Footer Component
// Day 10 Final Project - Sreejith Sreekumar

import { APP_NAME, APP_VERSION } from '../constants/constants';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>{APP_NAME}</h4>
          <p>Connecting Kerala's talent with opportunities</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#jobs">Browse Jobs</a></li>
            <li><a href="#about">About Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>📧 contact@keralajobs.com</p>
          <p>📱 +91 98765 43210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} {APP_NAME} v{APP_VERSION}</p>
        <p>Made with ❤️ by Sreejith Sreekumar - Day 10 Final Project</p>
      </div>
    </footer>
  );
}

export default Footer;
