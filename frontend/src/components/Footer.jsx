import { Link } from 'react-router-dom';
import { ChevronRight, MessageCircle } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="qb-footer" id="faqs">
      <div className="qb-footer-main">
        <div className="qb-footer-grid">
          {/* Column 1: Brand & Description */}
          <div className="qb-footer-brand-col">
            <Link
              to="/"
              className="qb-footer-logo-link"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <img src="/main.png" alt="QuickBaas.lk" className="qb-footer-logo" />
           {/*   { <span className="qb-footer-brand-name">
                QuickBaas<span>.lk</span>
              </span>} */}
            </Link>
            <p className="qb-footer-desc">
              Find and hire trusted technicians near you for all your home service needs in Sri Lanka.
            </p>
          </div>

          {/* Column 2: How to add services */}
          <div className="qb-footer-col">
            <h4 className="qb-footer-heading">How to add services</h4>
            <ul className="qb-footer-list">
              <li>
                <Link to="/register-technician">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Add Your Service</span>
                </Link>
              </li>
              <li>
                <Link to="/login">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Manage Your Profile</span>
                </Link>
              </li>
              <li>
                <a href="#how-it-works">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Booking Guide</span>
                </a>
              </li>
              <li>
                <a href="#services">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Service Guidelines</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Help & Support */}
          <div className="qb-footer-col">
            <h4 className="qb-footer-heading">Help &amp; Support</h4>
            <ul className="qb-footer-list">
              <li>
                <a href="#faqs">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>FAQ</span>
                </a>
              </li>
              <li>
                <a href="#contact">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Contact Us</span>
                </a>
              </li>
              <li>
                <a href="#support">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Support Center</span>
                </a>
              </li>
              <li>
                <a href="#terms">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Terms &amp; Conditions</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: About Us */}
          <div className="qb-footer-col">
            <h4 className="qb-footer-heading">About Us</h4>
            <ul className="qb-footer-list">
              <li>
                <a href="#about">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>About QuickBaas.lk</span>
                </a>
              </li>
              <li>
                <a href="#mission">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Our Mission</span>
                </a>
              </li>
              <li>
                <a href="#privacy">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Privacy Policy</span>
                </a>
              </li>
              <li>
                <Link to="#register-technician">
                  <ChevronRight size={15} className="qb-footer-arrow" />
                  <span>Careers</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Connect with us */}
          <div className="qb-footer-col qb-footer-connect-col">
            <h4 className="qb-footer-heading">Connect with us</h4>
            <div className="qb-footer-socials">
              <a
                href="#facebook"
                className="qb-social-item"
                aria-label="Facebook"
              >
                <span className="qb-social-circle qb-social-fb">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                </span>
                <span className="qb-social-label">Facebook</span>
              </a>

              <a
                href="#youtube"
                className="qb-social-item"
                aria-label="YouTube"
              >
                <span className="qb-social-circle qb-social-yt">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                  </svg>
                </span>
                <span className="qb-social-label">YouTube</span>
              </a>

              <a
                href="#support"
                className="qb-social-item"
                aria-label="Support"
              >
                <span className="qb-social-circle qb-social-support">
                  <MessageCircle size={18} />
                </span>
                <span className="qb-social-label">Support</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Royal Blue Copyright Bar */}
      <div className="qb-footer-bottom-bar">
        <p>&copy; 2026 QuickBaas.lk - All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;