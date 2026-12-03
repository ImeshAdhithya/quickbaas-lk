import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Home,
  Wrench,
} from 'lucide-react';
import { supabase } from '../services/supabaseClient';
import '../styles/Login.css';
import '../styles/Register.css';

export default function Register() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  // /register?role=technician pre-selects the technician tab
  const [role, setRole] = useState(
    searchParams.get('role') === 'technician' ? 'technician' : 'homeowner'
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.fullName.trim()) return 'Please enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return 'Please enter a valid email address.';
    // Sri Lankan mobile: 07XXXXXXXX or +947XXXXXXXX
    if (!/^(?:\+94|0)7\d{8}$/.test(form.phone.replace(/\s/g, '')))
      return 'Enter a valid Sri Lankan mobile number (e.g. 0771234567).';
    if (form.password.length < 8) return 'Password must be at least 8 characters.';
    if (form.password !== form.confirmPassword) return 'Passwords do not match.';
    return '';
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
      options: {
        data: {
          full_name: form.fullName.trim(),
          phone: form.phone.replace(/\s/g, ''),
          role,
        },
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    // If email confirmation is ON in Supabase, there is no session yet.
    // Technicians continue to onboarding (profile + NIC); homeowners go to the dashboard.
    const nextPage = role === 'technician' ? '/register-technician' : '/dashboard';
    if (data.session) {
      navigate(nextPage);
    } else {
      setSuccess('Account created! Check your email to confirm, then log in.');
      setTimeout(() => navigate('/login'), 3000);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-brand-header">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h2>Quick<span>Baas</span>.lk</h2>
        </Link>
        <p>Verified Repair Technicians Marketplace</p>
      </div>

      <div className="login-card">
        <div className="login-card-title">
          <h3>Create your account</h3>
          <p>
            {role === 'technician'
              ? 'Join as a technician and get verified bookings.'
              : 'Register as a homeowner to book verified technicians.'}
          </p>
        </div>

        <div className="role-toggle">
          <button
            type="button"
            className={role === 'homeowner' ? 'role-btn active' : 'role-btn'}
            onClick={() => setRole('homeowner')}
          >
            <Home size={16} /> Homeowner
          </button>
          <button
            type="button"
            className={role === 'technician' ? 'role-btn active' : 'role-btn'}
            onClick={() => setRole('technician')}
          >
            <Wrench size={16} /> Technician
          </button>
        </div>

        {error && (
          <div className="login-error-alert">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="register-success-alert">
            <CheckCircle2 size={16} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleRegister} noValidate>
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-with-icon">
              <User size={18} className="field-icon" />
              <input
                type="text"
                name="fullName"
                placeholder="Sadeepa Perera"
                value={form.fullName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <div className="input-with-icon">
              <Mail size={18} className="field-icon" />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <div className="input-with-icon">
              <Phone size={18} className="field-icon" />
              <input
                type="tel"
                name="phone"
                placeholder="0771234567"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="field-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="field-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Re-enter password"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="login-submit-btn" disabled={loading}>
            {loading
              ? 'Creating account...'
              : role === 'technician'
                ? 'Register & continue →'
                : 'Register →'}
          </button>
        </form>

        <div className="login-footer-text">
          Already have an account?{' '}
          <Link to="/login" className="text-link-btn">
            Log in
          </Link>
        </div>

      </div>

      <div className="ssl-secure-badge">
        <ShieldCheck size={16} color="#15803d" />
        <span>Your details are kept secure</span>
      </div>
    </div>
  );
}