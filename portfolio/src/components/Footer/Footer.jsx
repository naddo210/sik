import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTwitter, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-glass">
        <div className="container footer-container">
          <div className="footer-logo">
            <h2>LUXE</h2>
            <p>Luxury Model Portfolio</p>
          </div>

          <div className="footer-links">
            <div className="footer-nav">
              <h3>Navigation</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-social">
              <h3>Connect</h3>
              <div className="social-icons">
                <a href="#" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                <a href="#" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
                <a href="#" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
                <a href="#" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
                <a href="mailto:contact@luxemodel.com"><FaEnvelope /></a>
              </div>
            </div>

            <div className="footer-contact">
              <h3>Contact</h3>
              <p>Email: contact@luxemodel.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: 123 Fashion Ave, New York, NY</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} LUXE Model Portfolio. All rights reserved.</p>
          <p className="design-credit">
            Website designed by <a href="https://your-link-here.com" target="_blank" rel="noopener noreferrer">Nadeem Salmani</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
