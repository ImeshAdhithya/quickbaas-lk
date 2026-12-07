import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, MapPin, Settings, LogOut, Search, X, Bell, CheckCheck } from 'lucide-react';
import TopUtilityBar from './TopUtilityBar';
import { useLanguage } from '../context/LanguageContext';
import '../styles/DashboardNavbar.css';

const DashboardNavbar = ({
  onTabChange = () => {},
  onLogout = null,
  serviceSearch = '',
  onServiceSearchChange = () => {},
  userName = 'QuickBaas User',
  roleBadgeText = '',
  showSearch = true,
  showNotifications = false,
  notifications = [],
  onMarkAllRead = () => {},
  onNotificationClick = () => {},
}) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogoutClick = async () => {
    setProfileOpen(false);
    if (typeof onLogout === 'function') {
      await onLogout();
      return;
    }
    navigate('/');
  };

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

        {/* Center: Live Service Search Bar (Hidden when showSearch={false}) */}
        {showSearch && (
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
        )}

        {/* Right: Notification Bell (Optional) + Profile Icon & Dropdown */}
        <div className="nav-actions" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {showNotifications && (
            <div className="notif-menu-wrapper" ref={notifRef}>
              <button
                type="button"
                className="notif-trigger-btn"
                aria-label={t('techNotifTitle') || 'Notifications'}
                aria-expanded={notifOpen}
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="notif-count-badge">{unreadCount}</span>
                )}
              </button>

              {notifOpen && (
                <div className="notif-dropdown-menu">
                  <div className="notif-dropdown-header">
                    <span>{t('techNotifTitle') || 'Notifications'}</span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        className="notif-mark-read-btn"
                        onClick={onMarkAllRead}
                      >
                        <CheckCheck size={14} /> {t('techNotifMarkRead') || 'Mark all read'}
                      </button>
                    )}
                  </div>

                  {notifications.length === 0 ? (
                    <p className="notif-empty-msg">
                      {t('techNotifEmpty') || 'No new notifications.'}
                    </p>
                  ) : (
                    <div className="notif-dropdown-list">
                      {notifications.map((notif) => (
                        <button
                          key={notif.id}
                          type="button"
                          className={`notif-dropdown-item ${notif.unread ? 'unread' : ''}`}
                          onClick={() => {
                            setNotifOpen(false);
                            onNotificationClick(notif);
                          }}
                        >
                          <div className="notif-item-content">
                            <strong>{notif.title}</strong>
                            <p>{notif.message}</p>
                            <span>{notif.time}</span>
                          </div>
                          {notif.unread && <span className="notif-unread-dot" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="profile-menu-wrapper" ref={dropdownRef}>
            <button
              type="button"
              className="profile-trigger-btn"
              aria-label="Profile Menu"
              aria-expanded={profileOpen}
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
            >
              <User size={20} />
            </button>

            {profileOpen && (
              <div className="profile-dropdown-menu">
                <div className="profile-dropdown-header">
                  <p className="profile-dropdown-name">{userName}</p>
                  <span className="profile-dropdown-role">
                    {roleBadgeText || t('dashVerifiedBadge')}
                  </span>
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

                {showSearch && (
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
                )}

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
                  onClick={handleLogoutClick}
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