import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Check, ArrowRight, ShieldCheck, Zap, BarChart3, Globe, ShieldAlert, Key } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import './Login.css';

const Login = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  React.useEffect(() => {
    const user = localStorage.getItem('profile');
    if (user) {
      navigate('/');
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Login failed');

      localStorage.setItem('profile', JSON.stringify(data));
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Signup failed');

      // Instead of immediate redirect, show OTP step (simulated)
      setShowOtp(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password, otp })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Verification failed');

      localStorage.setItem('profile', JSON.stringify(data));
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setLoading(true);
    setError('');
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      const response = await fetch('http://localhost:5000/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: decoded.email,
          firstName: decoded.given_name,
          lastName: decoded.family_name,
          picture: decoded.picture
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Google login failed');

      localStorage.setItem('profile', JSON.stringify(data));
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="card glass">
        {/* LEFT PANEL */}
        <div className="left">
          <div className="grid-bg"></div>
          <div className="glow"></div>
          <div className="glow2"></div>

          <div className="logo-row">
            <div className="logo-icon">
              <Zap size={20} fill="white" />
            </div>
            <div className="logo-name">PrepAI</div>
          </div>

          <div className="hero">
            <div className="login-badge">
              <span className="badge-dot"></span>
              AI-Powered Placement Prep
            </div>
            <h1>Crack your<br /><span>dream</span><br />placement.</h1>
            <p>Mock interviews, coding challenges, and company-specific prep — all personalized to your resume.</p>

            <div className="login-features">
              <div className="feat">
                <div className="feat-check"><Check size={10} color="#4F6BFF" /></div>
                Resume-based question generation
              </div>
              <div className="feat">
                <div className="feat-check"><Check size={10} color="#4F6BFF" /></div>
                Real-time AI feedback & analytics
              </div>
              <div className="feat">
                <div className="feat-check"><Check size={10} color="#4F6BFF" /></div>
                Company-specific roadmaps
              </div>
            </div>
          </div>

          <div className="login-stats">
            <div className="stat">
              <div className="stat-num">12K+</div>
              <div className="stat-lbl">Students placed</div>
            </div>
            <div className="stat">
              <div className="stat-num">340+</div>
              <div className="stat-lbl">Companies</div>
            </div>
            <div className="stat">
              <div className="stat-num">94%</div>
              <div className="stat-lbl">Success rate</div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="right">
          <AnimatePresence mode="wait">
            {showOtp ? (
              <motion.div
                key="otp"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="otp-verify-step"
              >
                <div className="form-head">
                  <h2>Verify your email</h2>
                  <p>We've sent a 6-digit code to <b>{email}</b></p>
                </div>
                <form onSubmit={handleVerifyOtp} className="auth-form">
                  <div className="login-field">
                    <label>Enter Verification Code</label>
                    <div className="input-with-icon">
                      <Key size={16} />
                      <input
                        type="text"
                        placeholder="123456"
                        maxLength="6"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  {error && <div className="error-msg"><ShieldAlert size={14} /> {error}</div>}
                  <button type="submit" className="btn-auth-main">Verify & Continue</button>
                  <p className="switch-text-auth">Didn't get the code? <span>Resend Code</span></p>
                  <button type="button" className="back-link" onClick={() => setShowOtp(false)}>Back to Signup</button>
                </form>
              </motion.div>
            ) : (
              <div className="form-content">
                <div className="form-head">
                  <h2>{activeTab === 'login' ? 'Welcome back' : 'Get started free'}</h2>
                  <p>{activeTab === 'login' ? 'Sign in to continue your prep journey' : 'Create your account and start preparing today'}</p>
                </div>

                <div className="login-tabs">
                  <button
                    className={`login-tab ${activeTab === 'login' ? 'active' : ''}`}
                    onClick={() => setActiveTab('login')}
                  >
                    Sign In
                  </button>
                  <button
                    className={`login-tab ${activeTab === 'signup' ? 'active' : ''}`}
                    onClick={() => setActiveTab('signup')}
                  >
                    Create Account
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'login' ? (
                    <motion.form
                      key="login"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="auth-form"
                      onSubmit={handleLogin}
                    >
                      <div className="login-field">
                        <label>Email address</label>
                        <div className="input-with-icon">
                          <Mail size={16} />
                          <input
                            type="email"
                            placeholder="you@college.edu"
                            value={email}
                            onChange={(e) => setEmail(e.target.value.trim())}
                            required
                          />
                        </div>
                      </div>
                      <div className="login-field">
                        <label>Password</label>
                        <div className="input-with-icon">
                          <Lock size={16} />
                          <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>
                      </div>
                      {error && <div className="error-msg"><ShieldAlert size={14} /> {error}</div>}
                      <a className="forgot-link" href="#">Forgot password?</a>
                      <button type="submit" className="btn-auth-main" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign in to PrepAI'}
                      </button>

                      <div className="login-divider">or continue with</div>

                      <div className="google-auth-wrapper">
                        <GoogleLogin
                          onSuccess={handleGoogleSuccess}
                          onError={() => setError('Google Login Failed')}
                          theme="outline"
                          shape="pill"
                          width="320"
                        />
                      </div>
                      <p className="switch-text-auth">New here? <span onClick={() => setActiveTab('signup')}>Create a free account</span></p>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="signup"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="auth-form"
                      onSubmit={handleSignup}
                    >
                      <div className="login-row-fields">
                        <div className="login-field">
                          <label>First name</label>
                          <input type="text" placeholder="Ravi" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                        </div>
                        <div className="login-field">
                          <label>Last name</label>
                          <input type="text" placeholder="Kumar" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                        </div>
                      </div>
                      <div className="field-group">
                        <div className="login-field">
                          <label>College email</label>
                          <div className="input-with-icon">
                            <Mail size={16} />
                            <input
                              type="email"
                              placeholder="ravi@college.edu"
                              value={email}
                              onChange={(e) => setEmail(e.target.value.trim())}
                              required
                            />
                          </div>
                        </div>
                        <div className="login-field">
                          <label>Password</label>
                          <div className="input-with-icon">
                            <Lock size={16} />
                            <input type="password" placeholder="Create a strong password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                          </div>
                        </div>
                      </div>
                      {error && <div className="error-msg"><ShieldAlert size={14} /> {error}</div>}
                      <button type="submit" className="btn-auth-main" disabled={loading}>
                        {loading ? 'Creating account...' : 'Create Account'}
                      </button>

                      <div className="google-auth-wrapper">
                        <GoogleLogin
                          onSuccess={handleGoogleSuccess}
                          onError={() => setError('Google Login Failed')}
                          theme="outline"
                          shape="pill"
                          width="320"
                        />
                      </div>
                      <p className="switch-text-auth">Already have an account? <span onClick={() => setActiveTab('login')}>Sign in</span></p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Login;
