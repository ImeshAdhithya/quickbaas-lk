import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, MapPin, Settings, LogOut, Search, X } from 'lucide-react';
import TopUtilityBar from './TopUtilityBar';
import { useLanguage } from '../context/LanguageContext';
import '../styles/DashboardNavbar.css';

const DashboardNavbar = ({
  onTabChange = () => {},
  serviceSearch = '',
  onServiceSearchChange = () => {},
  userName = 'Imesh Perera',
}) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <TopUtilityBar />

      <header className="navbar-container">
        {/* Left: Brand Logo (Redirects to Home Page) */}
        <div className="dashboard-brand-group">
          <Link to="/" className="logo-home-link" title="Go to Home Page">
            <img src="/main.png" alt="QuickBaas Logo" className="nav-logo" />
          </Link>
        </div>

        {/* Center: Live Service Search Bar */}
        <div className="dashboard-topbar-search">
          <Search size={18} className="topbar-search-icon" />
          <input
            type="text"
            value={serviceSearch}
            onChange={(e) => onServiceSearchChange(e.target.value)}
            placeholder={t('dashSearchPlaceholder')}
            aria-label={t('dashSearchPlaceholder')}
          />
          {serviceSearch && (
            <button
              type="button"
              className="topbar-search-clear"
              onClick={() => onServiceSearchChange('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Right: Profile Icon & Dropdown */}
        <div className="nav-actions" ref={dropdownRef}>
          <div className="profile-menu-wrapper">
            <button
              type="button"
              className="profile-trigger-btn"
              aria-label="Profile Menu"
              aria-expanded={profileOpen}
              onClick={() => setProfileOpen((prev) => !prev)}
            >
              <User size={20} />
            </button>

            {profileOpen && (
              <div className="profile-dropdown-menu">
                <div className="profile-dropdown-header">
                  <p className="profile-dropdown-name">{userName}</p>
                  <span className="profile-dropdown-role">{t('dashVerifiedBadge')}</span>
                </div>

                <button
                  type="button"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    onTabChange('profile');
                  }}
                >
                  <User size={16} /> {t('dashProfile')}
                </button>

                <button
                  type="button"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    onTabChange('addresses');
                  }}
                >
                  <MapPin size={16} /> {t('dashAddresses')}
                </button>

                <button
                  type="button"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    onTabChange('settings');
                  }}
                >
                  <Settings size={16} /> {t('dashSettings')}
                </button>

                <div className="profile-dropdown-divider" />

                <button
                  type="button"
                  className="profile-dropdown-item profile-dropdown-logout"
                  onClick={() => navigate('/')}
                >
                  <LogOut size={16} /> {t('dashLogout')}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default DashboardNavbar;