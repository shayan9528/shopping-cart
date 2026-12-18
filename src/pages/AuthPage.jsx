import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function AuthPage({ mode, onAuthenticate }) {
  const isRegister = mode === 'register';
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim() || !password.trim() || (isRegister && !name.trim())) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Use at least 6 characters for your password.');
      return;
    }
    setError('');
    onAuthenticate({ name, email });
  }

  return (
    <section className="auth-page">
      <div className="auth-art">
        <div className="auth-art-circle">
          <div className="auth-art-sun" />
          <div className="auth-art-vase" />
          <span>✳</span>
        </div>
        <p>Make room for<br /><em>good things.</em></p>
      </div>
      <div className="auth-panel">
        <p className="eyebrow"><span className="eyebrow-line" /> {isRegister ? 'JOIN OUR LITTLE WORLD' : 'WELCOME BACK'}</p>
        <h1>{isRegister ? <>A good place<br />to <em>start.</em></> : <>Good to<br /><em>see you.</em></>}</h1>
        <p className="auth-intro">{isRegister ? 'Create an account and find your new favourites.' : 'Sign in to pick up where you left off.'}</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <label>Your name
              <input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="How should we call you?" required />
            </label>
          )}
          <label>Email address
            <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required />
          </label>
          <label>Password
            <input type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" minLength="6" required />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button auth-submit" type="submit">{isRegister ? 'Create your account' : 'Sign in'} <span>↗</span></button>
        </form>
        <p className="auth-switch">
          {isRegister ? 'Already have an account?' : 'New around here?'}{' '}
          <Link to={isRegister ? '/login' : '/register'} state={location.state}>{isRegister ? 'Sign in' : 'Create an account'}</Link>
        </p>
        <p className="demo-note">This is a demo shop. Any valid email and password will work.</p>
      </div>
    </section>
  );
}
