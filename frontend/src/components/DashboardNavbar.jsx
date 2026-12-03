import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, MapPin, Settings, LogOut } from 'lucide-react';
import '../styles/DashboardNavbar.css';

const DashboardNavbar = ({
  activeTab = 'services',
  onTabChange = () => {},
  bookingCount = 0,
  userName = '',
  onLogout = () => {},
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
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
    <header className="navbar-container">
      {/* Left: Brand Logo */}
      <div className="logo">
        <Link to="/">
          <img src="/main.png" alt="QuickBaas Logo" className="nav-logo" />
        </Link>
      </div>

      {/* Center: Dashboard Navigation Tabs */}
      <nav className="dashboard-tabs" aria-label="Dashboard Sections">
        <button
          type="button"
          className={`dashboard-tab-btn ${activeTab === 'services' ? 'active' : ''}`}
          onClick={() => onTabChange('services')}
        >
          Services
        </button>

        <button
          type="button"
          className={`dashboard-tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
          onClick={() => onTabChange('requests')}
        >
          My service request
          {bookingCount > 0 && (
            <span className="tab-count-badge">{bookingCount}</span>
          )}
        </button>

        <button
          type="button"
          className={`dashboard-tab-btn ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => onTabChange('map')}
        >
          Technicians on Map
        </button>
      </nav>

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
                <p className="profile-dropdown-name">{userName || 'Loading...'}</p>
                <span className="profile-dropdown-role">Verified Homeowner ✓</span>
              </div>

              <button
                type="button"
                className="profile-dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  onTabChange('profile');
                }}
              >
                <User size={16} /> My Profile
              </button>

              <button
                type="button"
                className="profile-dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  onTabChange('addresses');
                }}
              >
                <MapPin size={16} /> Saved Addresses
              </button>

              <button
                type="button"
                className="profile-dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  onTabChange('settings');
                }}
              >
                <Settings size={16} /> Account Settings
              </button>

              <div className="profile-dropdown-divider" />

              <button
                type="button"
                className="profile-dropdown-item profile-dropdown-logout"
                onClick={() => {
                  setProfileOpen(false);
                  onLogout();
                }}
              >
                <LogOut size={16} /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;