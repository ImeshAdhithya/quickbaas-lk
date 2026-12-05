import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section className="hero-section">
      {/* Full-Bleed Hero Background Image */}
      <img
        src="/home-hero.png"
        alt="QuickBaas Expert Technician"
        className="hero-bg-image"
      />
      <div className="hero-bg-overlay" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-content">
          <h1 className="hero-title">
            {t("heroTitleMain")}{" "}
            <span className="hero-title-highlight">
              {t("heroTitleHighlight")}
            </span>
          </h1>

          <p className="hero-subtitle">{t("heroSubtitle")}</p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="find-baas-btn"
              onClick={() => navigate("/login")}
            >
              {t("heroFindPros")} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Multi-Layer S-Curve Ribbon Wave Divider */}
      {/* Left-Top to Right-Bottom S-Curve Ribbon Wave Divider */}
      <div className="hero-wave-divider" aria-hidden="true">
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Blue-to-Green Ribbon Border Gradient */}
            <linearGradient
              id="waveRibbonGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="45%" stopColor="#2563eb" />
              <stop offset="78%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>

            {/* Main Canvas Gradient Matching Post-Hero Background */}
            <linearGradient
              id="heroWaveGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#d9f0ff" />
              <stop offset="50%" stopColor="#e6f7fc" />
              <stop offset="100%" stopColor="#dcfce7" />
            </linearGradient>
          </defs>

          {/* Subtle Translucent Left-Top Accent Swirl */}
          <path
            d="M0 10C260 54 580 112 960 128C1220 138 1360 112 1440 82V160H0V10Z"
            fill="url(#waveRibbonGradient)"
            fillOpacity="0.3"
          />

          {/* Crisp Blue-Green Ribbon Border Curve (Left Top -> Right Bottom) */}
          <path
            d="M0 42C320 6 660 108 1040 128C1240 138 1365 118 1440 96V160H0V42Z"
            fill="url(#waveRibbonGradient)"
          />

          {/* Main Foreground S-Curve Wave (Left Top -> Right Bottom) */}
          <path
            d="M0 58C320 22 660 122 1040 142C1240 152 1365 132 1440 112V160H0V58Z"
            fill="url(#heroWaveGradient)"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
