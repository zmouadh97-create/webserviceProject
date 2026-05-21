import { useMutation } from '@apollo/client';
import { AlertCircle, Car, Lock, Mail, MapPin, ShieldCheck, TrafficCone } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { LOGIN_MUTATION } from '../graphql/operations.js';

export const Login = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const [form, setForm] = useState({ email: 'admin@traffic.local', password: 'Admin123!2026' });
  const [login, { loading, error }] = useMutation(LOGIN_MUTATION);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const { data } = await login({ variables: { input: form } });
      auth.login(data.login);
      navigate('/', { replace: true });
    } catch {
      // Apollo error handled via `error` state
    }
  };

  return (
    <main className="login-screen">
      {/* Left: Visual / Branding */}
      <section className="login-visual">
        <div className="login-visual-pattern" />
        <div className="login-visual-content">
          <div className="login-visual-logo">
            <TrafficCone size={32} />
          </div>
          <h1>Smart Urban<br />Traffic Management</h1>
          <p>
            Monitor, analyse and control your city's traffic in real&#8209;time.
            Powered by AI-driven insights and live GPS tracking.
          </p>
          <div className="login-visual-features">
            <div className="login-visual-feature">
              <MapPin size={18} />
              Real-time GPS vehicle tracking
            </div>
            <div className="login-visual-feature">
              <ShieldCheck size={18} />
              Automatic incident detection
            </div>
            <div className="login-visual-feature">
              <Car size={18} />
              Traffic density analytics
            </div>
          </div>
        </div>
      </section>

      {/* Right: Login Form */}
      <section className="login-form-side">
        <form className="login-panel" onSubmit={handleSubmit}>
          <div className="login-panel-header">
            <h2>Welcome back</h2>
            <p>Sign in to your operator account</p>
          </div>

          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input
                id="login-email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                type="email"
                placeholder="admin@traffic.local"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input
                id="login-password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                type="password"
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && (
            <div className="login-error">
              <AlertCircle size={18} />
              {error.message || 'Authentication failed. Please check your credentials.'}
            </div>
          )}

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? (
              <>Signing in…</>
            ) : (
              <>
                <Lock size={18} />
                Sign in
              </>
            )}
          </button>
        </form>
      </section>
    </main>
  );
};
