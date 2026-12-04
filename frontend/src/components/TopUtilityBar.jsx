import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/TopUtilityBar.css';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'si', label: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்' },
];

const TopUtilityBar = () => {
  const { language, setLanguage } = useLanguage();

  // Active language is hidden; only the other two languages are displayed
  const availableLanguages = LANGUAGES.filter((lang) => lang.code !== language);

  return (
    <div className="top-utility-bar" role="region" aria-label="Language and home bar">
      <div className="top-utility-inner">
        <Link
          to="/"
          className="top-utility-home-link"
          title="Home"
          aria-label="Go to Home Page"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Home size={15} strokeWidth={2.3} />
        </Link>

        {availableLanguages.map((lang) => (
          <button
            key={lang.code}
            type="button"
            className="top-utility-lang-btn"
            onClick={() => setLanguage(lang.code)}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TopUtilityBar;