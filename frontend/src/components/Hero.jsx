import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Tag, ThumbsUp, ArrowRight } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      {/* Subtle diagonal light accents on the right side */}
      <div className="hero-bg-glow" aria-hidden="true" />

      <div className="hero-inner">
        {/* Left Column: Headline, Trust Pills & CTA */}
        <div className="hero-content">
          <h1 className="hero-title">
            Expert technicians at your doorstep, <span>on demand.</span>
          </h1>

          <p className="hero-subtitle">
            Connect with background-checked plumbers, electricians, carpenters,
            and professional cleaners across Sri Lanka instantly.
          </p>

          <div className="hero-cta-row">
            <div className="trust-badges">
              <span className="trust-pill">
                <ShieldCheck size={16} className="trust-pill-icon" />
                <span>
                  100% Background
                  <br />
                  Verified
                </span>
              </span>
              <span className="trust-pill">
                <Tag size={16} className="trust-pill-icon" />
                <span>
                  Fixed Transparent
                  <br />
                  Pricing
                </span>
              </span>
              <span className="trust-pill">
                <ThumbsUp size={16} className="trust-pill-icon" />
                <span>
                  Satisfaction
                  <br />
                  Guaranteed
                </span>
              </span>
            </div>

            <button
              type="button"
              className="find-baas-btn"
              onClick={() => navigate('/login')}
            >
              Find Pros <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right Column: Technician Illustration */}
        <div className="hero-visual">
          <img
            src="/technician-hero.png"
            alt="QuickBaas Verified Technician"
            className="hero-illustration"
          />
        </div>
      </div>

      {/* Bottom S-Curve White Wave Blending into Categories Section */}
      <div className="hero-wave-divider" aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 95C320 135 640 115 960 65C1180 30 1340 45 1440 70V120H0V95Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;