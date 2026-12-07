import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import TopUtilityBar from '../components/TopUtilityBar';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import {
  validateSriLankanPhone,
  validateOfficialEmail,
} from '../utils/validation';
import { supabase } from '../services/supabaseClient';
import '../styles/Login.css';

const CROSSFADE_SECONDS = 0.3;

export default function Login() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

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

          const rawProgress = Math.min(1, Math.max(0, 1 - remaining / CROSSFADE_SECONDS));
          const eased = rawProgress * rawProgress * (3 - 2 * rawProgress);

          activeVid.style.opacity = String(1 - eased);
          nextVid.style.opacity = String(eased);

          if (mist) {
            const pulse = Math.sin(rawProgress * Math.PI) * 0.12;
            mist.style.opacity = String(pulse);
          }
        } else if (isCrossfadingRef.current && (remaining <= 0 || activeVid.ended)) {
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

  const handleGoogleAuth = async () => {
    setErrorMsg('');
    setGoogleLoading(true);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/user-dashboard`,
        queryParams: {
          access_type: 'offline',
          prompt: 'select_account',
        },
      },
    });

    if (error) {
      setErrorMsg(error.message);
      setGoogleLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const trimmedIdentifier = email.trim();

    if (!trimmedIdentifier || !password) {
      setErrorMsg(t('loginError') || 'Please enter your email/phone number and password.');
      return;
    }

    const phoneCheck = validateSriLankanPhone(trimmedIdentifier);
    const emailCheck = validateOfficialEmail(trimmedIdentifier, { required: true });

    if (!phoneCheck.isValid && !emailCheck.isValid) {
      setErrorMsg(
        t('loginInvalidIdentifier') ||
          'Please enter a valid email address or Sri Lankan phone number (+94 / 07X).'
      );
      return;
    }

    if (password.length < 8) {
      setErrorMsg(
        t('signupErrorLength') || 'Password must be at least 8 characters.'
      );
      return;
    }

    const normalizedEmail = emailCheck.isValid ? emailCheck.normalized : '';
    const normalizedPhone = phoneCheck.isValid ? phoneCheck.normalized : '';

    try {
      const savedTechRaw = localStorage.getItem('qb_registered_tech');
      if (savedTechRaw) {
        const savedTech = JSON.parse(savedTechRaw);
        const savedTechPhoneNorm = validateSriLankanPhone(savedTech.phone).normalized;

        const matchesPhone =
          normalizedPhone &&
          (savedTechPhoneNorm === normalizedPhone || savedTech.phone === trimmedIdentifier);
        const matchesEmail =
          normalizedEmail && savedTech.email === normalizedEmail;

        if ((matchesPhone || matchesEmail) && savedTech.password === password) {
          localStorage.setItem('qb_current_user', JSON.stringify(savedTech));
          setErrorMsg('');
          navigate('/technician-dashboard');
          return;
        }
      }

      const savedHomeownerRaw = localStorage.getItem('qb_registered_homeowner');
      if (savedHomeownerRaw) {
        const savedHomeowner = JSON.parse(savedHomeownerRaw);
        if (
          normalizedEmail &&
          savedHomeowner.email === normalizedEmail &&
          savedHomeowner.password === password
        ) {
          localStorage.setItem('qb_current_user', JSON.stringify(savedHomeowner));
          setErrorMsg('');
          navigate('/user-dashboard');
          return;
        }
      }
    } catch {
      // Fallback if localStorage parsing fails
    }

    localStorage.setItem(
      'qb_current_user',
      JSON.stringify({
        role: 'homeowner',
        fullName: 'Supun Perera',
        email: normalizedEmail || normalizedPhone,
      }),
    );
    setErrorMsg('');
    navigate('/user-dashboard');
  };

  return (
    <div className="login-page-wrapper">
      <TopUtilityBar />

      <main className="login-split-main">
        <Link to="/" className="login-floating-logo-link" title="Back to Home">
          <img src="/main.png" alt="QuickBaas.lk" className="login-floating-logo" />
        </Link>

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
          <div className="login-video-blend-overlay" />
        </section>

        <section className="login-form-side">
          <div className="login-form-box">
            <div className="login-form-brand">
              <img src="/main.png" alt="QuickBaas.lk" className="login-form-logo" />
            </div>

            <div className="login-heading-block">
              <h1>{t('loginWelcome')}</h1>
              <p>{t('loginSubtitle')}</p>
            </div>

            {errorMsg && (
              <div className="login-error-alert" role="alert">
                <AlertCircle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="login-actual-form" noValidate>
              <div className="login-field-group">
                <label htmlFor="login-email">{t('loginEmailLabel')}</label>
                <div className="login-pill-input">
                  <Mail size={18} className="login-input-icon" />
                  <input
                    id="login-email"
                    type="text"
                    placeholder="support@quickbaas.lk / +94 7X XXX XXXX"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="login-field-group">
                <label htmlFor="login-password">{t('loginPasswordLabel')}</label>
                <div className="login-pill-input">
                  <Lock size={18} className="login-input-icon" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('loginPasswordPlaceholder')}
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
                    {t('loginForgot')}
                  </a>
                </div>
              </div>

              <button type="submit" className="login-primary-pill-btn">
                <span>{t('loginSubmit')}</span>
              </button>
            </form>

            <div className="login-or-divider">
              <span>{t('loginOr')}</span>
            </div>

            <button
              type="button"
              className="login-google-pill-btn"
              onClick={handleGoogleAuth}
              disabled={googleLoading}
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
              <span>{googleLoading ? '...' : t('loginGoogle')}</span>
            </button>

            <p className="login-register-prompt">
              {t('loginNoAccount')}{' '}
              <Link to="/signup" className="login-register-link">
                {t('loginRegister')}
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}