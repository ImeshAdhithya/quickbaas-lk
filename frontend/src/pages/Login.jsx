import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';
import '../styles/Login.css';

const CROSSFADE_SECONDS = 0.3; /* 1.15; */

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);

  const videoARef = useRef(null);
  const videoBRef = useRef(null);
  const mistPulseRef = useRef(null);
  const activeSlotRef = useRef('A');
  const isCrossfadingRef = useRef(false);

  const navigate = useNavigate();

  useEffect(() => {
    const vidA = videoARef.current;
    const vidB = videoBRef.current;
    const mist = mistPulseRef.current;
    if (!vidA || !vidB) return;

    let rafId;

    const startPlayback = async () => {
      try {
        vidA.currentTime = 0;
        vidA.style.opacity = '1';
        vidB.style.opacity = '0';
        await vidA.play();
      } catch {
        // Ignore autoplay restriction errors if browser blocks before interaction
      }
    };

    startPlayback();

    const tick = () => {
      const activeVid = activeSlotRef.current === 'A' ? vidA : vidB;
      const nextVid = activeSlotRef.current === 'A' ? vidB : vidA;

      if (activeVid.duration && !Number.isNaN(activeVid.duration)) {
        const remaining = activeVid.duration - activeVid.currentTime;

        if (remaining <= CROSSFADE_SECONDS && remaining > 0) {
          if (!isCrossfadingRef.current) {
            isCrossfadingRef.current = true;
            nextVid.currentTime = 0;
            nextVid.play().catch(() => {});
          }

          // Smooth ease-in-out progress (0 -> 1)
          const rawProgress = Math.min(1, Math.max(0, 1 - remaining / CROSSFADE_SECONDS));
          const eased = rawProgress * rawProgress * (3 - 2 * rawProgress);

          activeVid.style.opacity = String(1 - eased);
          nextVid.style.opacity = String(eased);

          // Subtle soft mist pulse peaking at midpoint of crossfade
          if (mist) {
            const pulse = Math.sin(rawProgress * Math.PI) * 0.12;
            mist.style.opacity = String(pulse);
          }
        } else if (isCrossfadingRef.current && (remaining <= 0 || activeVid.ended)) {
          // Complete swap to next layer
          activeVid.pause();
          activeVid.currentTime = 0;
          activeVid.style.opacity = '0';
          nextVid.style.opacity = '1';
          if (mist) mist.style.opacity = '0';

          activeSlotRef.current = activeSlotRef.current === 'A' ? 'B' : 'A';
          isCrossfadingRef.current = false;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      vidA.pause();
      vidB.pause();
    };
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      setError(false);
      navigate('/dashboard');
    } else {
      setError(true);
    }
  };

  return (
    <div className="login-page-wrapper">
      {/* Fixed Top Navigation Bar (Left Logo as Home Page) */}
      <header className="login-top-navbar">
        <Link
          to="/"
          className="login-top-logo-link"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <img src="/main.png" alt="QuickBaas.lk" className="login-top-logo" />
        </Link>
      </header>

      {/* Split-Screen Main Content */}
      <main className="login-split-main">
        {/* Left & Full-Bleed Background: Dual-Layer Crossfading Walking Technician Video */}
        <section className="login-video-side" aria-hidden="true">
          <video
            ref={videoARef}
            className="login-hero-video login-video-layer"
            src="/login-hero.mp4"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            onContextMenu={(e) => e.preventDefault()}
          />
          <video
            ref={videoBRef}
            className="login-hero-video login-video-layer"
            src="/login-hero.mp4"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            onContextMenu={(e) => e.preventDefault()}
          />
          {/* <div ref={mistPulseRef} className="login-loop-mist-pulse" /> */}
          <div className="login-video-blend-overlay" />
        </section>

        {/* Right Side: Clean Boxless Glass Login Form */}
        <section className="login-form-side">
          <div className="login-form-box">
            <div className="login-form-brand">
              <img src="/main.png" alt="QuickBaas.lk" className="login-form-logo" />
            </div>

            <div className="login-heading-block">
              <h1>Welcome Back!</h1>
              <p>Sign in to continue to your QuickBaas.lk account.</p>
            </div>

            {error && (
              <div className="login-error-alert" role="alert">
                <AlertCircle size={16} />
                <span>Please enter your email/phone number and password.</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="login-actual-form">
              <div className="login-field-group">
                <label htmlFor="login-email">Email or Phone Number</label>
                <div className="login-pill-input">
                  <Mail size={18} className="login-input-icon" />
                  <input
                    id="login-email"
                    type="text"
                    placeholder="support@quickbaas.lk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="login-field-group">
                <label htmlFor="login-password">Password</label>
                <div className="login-pill-input">
                  <Lock size={18} className="login-input-icon" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="login-eye-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <div className="login-forgot-row">
                  <a
                    href="#forgot"
                    onClick={(e) => e.preventDefault()}
                    className="login-forgot-link"
                  >
                    Forgot Password?
                  </a>
                </div>
              </div>

              <button type="submit" className="login-primary-pill-btn">
                <span>Log In</span>
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="login-or-divider">
              <span>or</span>
            </div>

            <button
              type="button"
              className="login-google-pill-btn"
              onClick={() => navigate('/dashboard')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Sign in with Google</span>
            </button>

            <p className="login-register-prompt">
              Don&apos;t have an account?{' '}
              <Link to="/" className="login-register-link">
                Register
              </Link>
            </p>
          </div>
        </section>
      </main>

      {/* Dark Theme Marketplace Footer */}
      <Footer />
    </div>
  );
}