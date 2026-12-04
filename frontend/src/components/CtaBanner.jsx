import { useNavigate } from 'react-router-dom';
import { Home, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CtaBanner = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section className="cta-banner-section" id="about">
      <div className="cta-banner-card">
        <div className="cta-banner-left">
          <div className="cta-house-badge" aria-hidden="true">
            <Home size={42} strokeWidth={1.8} />
            <span className="cta-check-dot">
              <CheckCircle2 size={20} />
            </span>
          </div>

          <div className="cta-banner-text">
            <h2>{t('ctaTitle')}</h2>
            <p>{t('ctaDesc')}</p>
          </div>
        </div>

        <button
          type="button"
          className="cta-join-btn"
          onClick={() => navigate('/login')}
        >
          {t('ctaJoinBtn')} <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};

export default CtaBanner;