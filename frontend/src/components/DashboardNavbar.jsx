import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, MapPin, Settings, LogOut, Search, X, Bell } from 'lucide-react';
import TopUtilityBar from './TopUtilityBar';
import { useLanguage } from '../context/LanguageContext';
import '../styles/DashboardNavbar.css';

const SEEN_KEY = 'qb_seen_notifications';

const STATUS_LABEL_KEYS = {
  accepted: 'reqTabAccepted',
  in_progress: 'reqTabInProgress',
  completed: 'reqTabCompleted',
  cancelled: 'reqTabCancelled',
};

const readSeenIds = () => {
  try {
    return JSON.parse(localStorage.getItem(SEEN_KEY)) || [];
  } catch {
    return [];
  }
};

const DashboardNavbar = ({
  onTabChange = () => {},
  serviceSearch = '',
  onServiceSearchChange = () => {},
  userName = '',
  onLogout = () => {},
  notifications = [],
}) => {
  const { t } = useLanguage();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [seenIds, setSeenIds] = useState(readSeenIds);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter((n) => !seenIds.includes(n.id)).length;

  const saveSeenIds = (ids) => {
    setSeenIds(ids);
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(ids));
    } catch {
      // storage not available: the bell still works, it just forgets after a refresh
    }
  };

  const markAllRead = () => {
    saveSeenIds([...new Set([...seenIds, ...notifications.map((n) => n.id)])]);
  };

  const handleNotificationClick = (notification) => {
    saveSeenIds([...new Set([...seenIds, notification.id])]);
    setNotifOpen(false);
    onTabChange('requests');
  };

  // Close the bell and profile dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
        setNotifOpen(false);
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

        {/* Right: Notification Bell, Profile Icon & Dropdown */}
        <div className="nav-actions" ref={dropdownRef}>
          <div className="notif-bell-wrapper">
            <button
              type="button"
              className="notif-bell-btn"
              aria-label={t('notifTitle')}
              aria-expanded={notifOpen}
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="notif-badge">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="notif-dropdown">
                <div className="notif-header">
                  <span className="notif-title">{t('notifTitle')}</span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      className="notif-mark-read"
                      onClick={markAllRead}
                    >
                      {t('notifMarkRead')}
                    </button>
                  )}
                </div>

                {notifications.length === 0 ? (
                  <p className="notif-empty">{t('notifEmpty')}</p>
                ) : (
                  <ul className="notif-list">
                    {notifications.map((n) => (
                      <li key={n.id}>
                        <button
                          type="button"
                          className={`notif-item ${
                            seenIds.includes(n.id) ? '' : 'unread'
                          }`}
                          onClick={() => handleNotificationClick(n)}
                        >
                          <span className="notif-item-title">{n.technician}</span>
                          <span className="notif-item-text">
                            {n.service} — {t(STATUS_LABEL_KEYS[n.status] || n.status)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="profile-menu-wrapper">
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
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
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