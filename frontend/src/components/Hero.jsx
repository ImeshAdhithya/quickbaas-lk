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

      {/* Curved Wave Divider Matching Original S-Curve + Brand Logo Green */}
      <div className="hero-wave-divider" aria-hidden="true">
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Brand Logo Green Ribbon Fill */}
            <linearGradient
              id="logoGreenWaveGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#16a34a" />
              <stop offset="45%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>

            {/* Post-Hero Canvas Gradient so the Bottom Seam Blends Smoothly */}
            <linearGradient
              id="heroCanvasBlendGradient"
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

          {/* Subtle Translucent Green Accent Swirl */}
          <path
            d="M0 18C260 -12 560 98 940 112C1190 120 1340 88 1440 52V160H0V18Z"
            fill="url(#logoGreenWaveGradient)"
            fillOpacity="0.28"
          />

          {/* Main Brand Logo Green Curved Band (Matches Screenshot 58 Curve) */}
          <path
            d="M0 38C280 2 580 112 960 122C1200 128 1345 96 1440 62V160H0V38Z"
            fill="url(#logoGreenWaveGradient)"
          />

          {/* Bottom Cutout Matching Post-Hero Background Gradient */}
          <path
            d="M0 118C320 68 680 136 1060 142C1250 145 1370 126 1440 108V160H0V118Z"
            fill="url(#heroCanvasBlendGradient)"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;