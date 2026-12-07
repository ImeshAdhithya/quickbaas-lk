import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import TopUtilityBar from '../components/TopUtilityBar';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import {
  validateOfficialEmail,
  validateStrongPassword,
} from '../utils/validation';
import { supabase } from '../services/supabaseClient';
import '../styles/SignUp.css';

const CROSSFADE_SECONDS = 0.3;

export default function SignUp() {
  const { t } = useLanguage();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

  const handleSignUp = (e) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password || !confirmPassword) {
      setErrorMsg(t('signupErrorRequired') || 'Please fill in all required fields.');
      return;
    }

    const emailResult = validateOfficialEmail(email, { required: true });
    if (!emailResult.isValid) {
      setErrorMsg(
        t('errorInvalidEmail') ||
          'Please enter a valid email address (e.g., name@example.com).'
      );
      return;
    }

    const passwordResult = validateStrongPassword(password);
    if (!passwordResult.isValid) {
      setErrorMsg(
        t('errorWeakPassword') ||
          'Password must be at least 8 characters and include letters, numbers, and symbols (e.g., @, #, $, !).'
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg(t('signupErrorMismatch') || 'Passwords do not match.');
      return;
    }

    if (!acceptTerms) {
      setErrorMsg(t('signupErrorTerms') || 'Please accept the Terms of Use & Privacy Policy.');
      return;
    }

    const registeredHomeowner = {
      role: 'homeowner',
      fullName: `${firstName.trim()} ${lastName.trim()}`,
      email: emailResult.normalized,
      password,
    };

    localStorage.setItem('qb_registered_homeowner', JSON.stringify(registeredHomeowner));
    localStorage.setItem('qb_current_user', JSON.stringify(registeredHomeowner));

    setErrorMsg('');
    navigate('/user-dashboard');
  };

  return (
    <div className="signup-page-wrapper">
      <TopUtilityBar />

      <main className="signup-split-main">
        <Link to="/" className="signup-floating-logo-link" title="Back to Home">
          <img src="/main.png" alt="QuickBaas.lk" className="signup-floating-logo" />
        </Link>

        <section className="signup-video-side" aria-hidden="true">
          <video
            ref={videoARef}
            className="signup-hero-video signup-video-layer"
            src="/sign-up-hero.mp4"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            onContextMenu={(e) => e.preventDefault()}
          />
          <video
            ref={videoBRef}
            className="signup-hero-video signup-video-layer"
            src="/sign-up-hero.mp4"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            onContextMenu={(e) => e.preventDefault()}
          />
          <div ref={mistPulseRef} className="signup-loop-mist-pulse" />
          <div className="signup-video-blend-overlay" />
        </section>

        <section className="signup-form-side">
          <div className="signup-form-box">
            <div className="signup-form-brand">
              <img src="/main.png" alt="QuickBaas.lk" className="signup-form-logo" />
            </div>

            <div className="signup-heading-block">
              <h1>{t('signupTitle') || 'Sign Up'}</h1>
              <p>{t('signupSubtitle') || 'Create your account and get started with QuickBaas.lk'}</p>
            </div>

            {errorMsg && (
              <div className="signup-error-alert" role="alert">
                <AlertCircle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSignUp} className="signup-actual-form" noValidate>
              <div className="signup-name-row">
                <div className="signup-pill-input">
                  <User size={18} className="signup-input-icon" />
                  <input
                    type="text"
                    placeholder={t('signupFirstName') || 'First Name'}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>

                <div className="signup-pill-input">
                  <User size={18} className="signup-input-icon" />
                  <input
                    type="text"
                    placeholder={t('signupLastName') || 'Last Name'}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>

              <div className="signup-pill-input">
                <Mail size={18} className="signup-input-icon" />
                <input
                  type="email"
                  placeholder={t('signupEmail') || 'Email'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="signup-pill-input">
                <Lock size={18} className="signup-input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('signupPassword') || 'Password (8+ chars, letters, numbers & symbols)'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="signup-eye-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className="signup-pill-input">
                <Lock size={18} className="signup-input-icon" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder={t('signupConfirmPassword') || 'Confirm Password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="signup-eye-toggle"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <label className="signup-terms-label">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                />
                <span>
                  {t('signupAcceptTerms') || 'I accept the'}{' '}
                  <a href="#terms" onClick={(e) => e.preventDefault()}>
                    {t('signupTerms') || 'Terms of Use'}
                  </a>{' '}
                  &amp;{' '}
                  <a href="#privacy" onClick={(e) => e.preventDefault()}>
                    {t('signupPrivacy') || 'Privacy Policy'}
                  </a>
                  .
                </span>
              </label>

              <button type="submit" className="signup-primary-pill-btn">
                <span>{t('signupSubmit') || 'Sign Up'}</span>
              </button>
            </form>

            <div className="signup-or-divider">
              <span>{t('loginOr')}</span>
            </div>

            <button
              type="button"
              className="signup-google-pill-btn"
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
              <span>{googleLoading ? '...' : t('signupGoogle') || 'Sign up with Google'}</span>
            </button>

            <p className="signup-login-prompt">
              {t('signupHaveAccount') || 'Already have an account?'}{' '}
              <Link to="/login" className="signup-login-link">
                {t('signupLoginHere') || 'Login here.'}
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}