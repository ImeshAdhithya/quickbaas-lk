import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { User, Menu, X } from 'lucide-react';
import TopUtilityBar from './TopUtilityBar';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { t } = useLanguage();
  const [activeNav, setActiveNav] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isClickScrolling = useRef(false);
  const scrollTimeout = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const sectionIds = ['services', 'how-it-works', 'about'];

    const handleScroll = () => {
      if (isClickScrolling.current) return;

      if (window.scrollY < 180) {
        setActiveNav('');
        return;
      }

      const scrollOffset = window.innerHeight * 0.35;
      let currentSection = '';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= scrollOffset && rect.bottom > scrollOffset) {
            currentSection = id;
            break;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        const aboutEl = document.getElementById('about');
        if (aboutEl) {
          currentSection = 'about';
        }
      }

      setActiveNav(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  // Close mobile menu when clicking outside or resizing to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId) => {
    isClickScrolling.current = true;
    setActiveNav(sectionId);
    setMobileMenuOpen(false);

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 750);
  };

  return (
    <>
      <TopUtilityBar />

      <header ref={navRef} className="navbar-container">
        <div className="logo">
          <Link
            to="/"
            onClick={() => {
              handleNavClick('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img src="/main.png" alt="QuickBaas Logo" className="nav-logo" />
          </Link>
        </div>

        {/* Mobile Three-Line Hamburger Toggle Button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Inline Navigation */}
        <nav className="nav-links">
          <a
            href="#services"
            className={activeNav === 'services' ? 'active' : ''}
            onClick={() => handleNavClick('services')}
          >
            {t('navExplore')}
          </a>
          <a
            href="#how-it-works"
            className={activeNav === 'how-it-works' ? 'active' : ''}
            onClick={() => handleNavClick('how-it-works')}
          >
            {t('navHowItWorks')}
          </a>
          <a
            href="#about"
            className={activeNav === 'about' ? 'active' : ''}
            onClick={() => handleNavClick('about')}
          >
            {t('navAbout')}
          </a>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login-btn">
            {t('navLogin')}
          </Link>

          <Link to="/register-technician" className="join-btn">
            {t('navJoinTech')} <User size={16} />
          </Link>
        </div>

        {/* Expandable Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <nav className="mobile-drawer-links">
              <a
                href="#services"
                className={activeNav === 'services' ? 'active' : ''}
                onClick={() => handleNavClick('services')}
              >
                {t('navExplore')}
              </a>
              <a
                href="#how-it-works"
                className={activeNav === 'how-it-works' ? 'active' : ''}
                onClick={() => handleNavClick('how-it-works')}
              >
                {t('navHowItWorks')}
              </a>
              <a
                href="#about"
                className={activeNav === 'about' ? 'active' : ''}
                onClick={() => handleNavClick('about')}
              >
                {t('navAbout')}
              </a>
            </nav>

            <div className="mobile-drawer-divider" />

            <div className="mobile-drawer-actions">
              <div className="mobile-drawer-top-row">
                <Link
                  to="/login"
                  className="login-btn mobile-login-btn"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('navLogin')}
                </Link>
              </div>

              <Link
                to="/register-technician"
                className="join-btn mobile-join-btn"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('navJoinTech')} <User size={16} />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;