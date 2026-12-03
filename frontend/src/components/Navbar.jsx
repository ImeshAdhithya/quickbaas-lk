import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';

const Navbar = () => {
  const [activeNav, setActiveNav] = useState('');
  const isClickScrolling = useRef(false);
  const scrollTimeout = useRef(null);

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

  const handleNavClick = (sectionId) => {
    isClickScrolling.current = true;
    setActiveNav(sectionId);

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 750);
  };

  return (
    <header className="navbar-container">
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

      <nav className="nav-links">
        <a
          href="#services"
          className={activeNav === 'services' ? 'active' : ''}
          onClick={() => handleNavClick('services')}
        >
          Explore Services
        </a>
        <a
          href="#how-it-works"
          className={activeNav === 'how-it-works' ? 'active' : ''}
          onClick={() => handleNavClick('how-it-works')}
        >
          How it Works
        </a>
        <a
          href="#about"
          className={activeNav === 'about' ? 'active' : ''}
          onClick={() => handleNavClick('about')}
        >
          About
        </a>
      </nav>

      <div className="nav-actions">
        <button type="button" className="lang-btn">EN</button>

        <Link to="/login" className="login-btn">
          Log in
        </Link>

        <Link to="/register-technician" className="join-btn">
          Join as technician <User size={16} />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;