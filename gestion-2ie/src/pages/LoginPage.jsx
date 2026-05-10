// src/pages/LoginPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

function LoginPage() {
  const { login, register } = useAuth();
  const navigate  = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm]   = useState({ nom: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        if (!form.nom?.trim()) throw new Error('Le nom est requis.');
        if (!form.email?.trim()) throw new Error('L’email est requis.');
        if (!form.password) throw new Error('Le mot de passe est requis.');
        if (form.password !== form.confirmPassword) throw new Error('Les mots de passe doivent correspondre.');
        await register(form.nom, form.email, form.password);
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <span className="logo-icon">⬡</span>
          </div>
          <h1 className="login-title">Bon retour</h1>
          <p className="login-subtitle">Connectez-vous à votre espace</p>
        </div>

        {error && (
          <div className="login-error" role="alert">
            <span className="error-icon">!</span>
            <span>{error}</span>
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {mode === 'register' && (
          <div className="field-group">
            <label htmlFor="nom" className="field-label">Nom complet</label>
            <div className="field-wrapper">
              <input
                id="nom"
                name="nom"
                type="text"
                className="field-input"
                placeholder="Votre nom"
                value={form.nom}
                onChange={handleChange}
                autoComplete="name"
                required={mode === 'register'}
              />
            </div>
          </div>
        )}

        <div className="field-group">
            <label htmlFor="email" className="field-label">Adresse e-mail</label>
            <div className="field-wrapper">
              <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <input
                id="email"
                name="email"
                type="email"
                className="field-input"
                placeholder="vous@exemple.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="field-group">
            <div className="field-label-row">
              <label htmlFor="password" className="field-label">Mot de passe</label>
              {mode === 'login' ? (
                <a href="/forgot-password" className="forgot-link">Oublié ?</a>
              ) : (
                <span className="forgot-link" style={{ opacity: 0.6, cursor: 'default' }}>Minimum 6 caractères</span>
              )}
            </div>
            <div className="field-wrapper">
              <svg className="field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                className="field-input"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Masquer' : 'Afficher'}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {mode === 'register' && (
            <div className="field-group">
              <label htmlFor="confirmPassword" className="field-label">Confirmer mot de passe</label>
              <div className="field-wrapper">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  className="field-input"
                  placeholder="••••••••"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>
            </div>
          )}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <span className="btn-spinner" />
            ) : (
              <>
                <span>{mode === 'login' ? 'Se connecter' : 'Créer un compte'}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12,5 19,12 12,19"/>
                </svg>
              </>
            )}
          </button>
        </form>

        <p className="login-footer">
          {mode === 'login' ? (
            <>Pas encore de compte ?{' '}
            <button type="button" className="register-link" onClick={() => setMode('register')}>
              Créer un compte
            </button></>
          ) : (
            <>Vous avez déjà un compte ?{' '}
            <button type="button" className="register-link" onClick={() => setMode('login')}>
              Se connecter
            </button></>
          )}
        </p>
      </div>
    </div>
  );
}
export default LoginPage;