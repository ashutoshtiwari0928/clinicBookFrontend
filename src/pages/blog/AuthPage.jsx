import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Feather, LockKeyhole, Mail, UserRound } from 'lucide-react';
import Brand from '../../components/blog/Brand';

export default function AuthPage({ onSignIn, onSignUp, onGuest }) {
  const [mode, setMode] = useState('signin');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'reader' });
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const submit = event => {
    event.preventDefault();
    setError('');
    try {
      if (mode === 'signup') onSignUp(form);
      else onSignIn({ email: form.email, password: form.password });
    } catch (authError) {
      setError(authError.message);
    }
  };

  return (
    <div className="auth-page">
      <header className="site-header"><div className="site-header-inner"><Brand /><a href="#/" className="auth-back" onClick={event => { event.preventDefault(); onGuest(); }}><ArrowLeft size={14} /> BACK TO JOURNAL</a></div></header>
      <main className="auth-content">
        <section className="auth-card">
          <div className="auth-icon"><Feather size={19} /></div>
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR PLACE AT THE JOURNAL</div>
          <h1>{mode === 'signin' ? <>Welcome <em>back.</em></> : <>Make yourself <em>at home.</em></>}</h1>
          <p className="auth-intro">{mode === 'signin' ? 'Sign in to manage your writing or pick up where you left off.' : 'Create an account to join the Fieldnotes community.'}</p>
          <div className="auth-tabs"><button className={mode === 'signin' ? 'auth-tab-active' : ''} onClick={() => { setMode('signin'); setError(''); }}>Sign in</button><button className={mode === 'signup' ? 'auth-tab-active' : ''} onClick={() => { setMode('signup'); setError(''); }}>Create account</button></div>
          <form onSubmit={submit}>
            {mode === 'signup' && <label className="auth-field"><span>YOUR NAME</span><div><UserRound size={15} /><input required value={form.name} onChange={event => update('name', event.target.value)} placeholder="Your name" autoComplete="name" /></div></label>}
            <label className="auth-field"><span>EMAIL ADDRESS</span><div><Mail size={15} /><input required type="email" value={form.email} onChange={event => update('email', event.target.value)} placeholder="you@example.com" autoComplete="email" /></div></label>
            <label className="auth-field"><span>PASSWORD</span><div><LockKeyhole size={15} /><input required type="password" minLength="6" value={form.password} onChange={event => update('password', event.target.value)} placeholder="At least 6 characters" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} /></div></label>
            {mode === 'signup' && <label className="auth-field"><span>ACCOUNT TYPE</span><select value={form.role} onChange={event => update('role', event.target.value)}><option value="reader">Reader — browse and read for free</option><option value="admin">Admin — write and manage stories</option></select><small>Admin roles are a local demo setting until backend authentication is connected.</small></label>}
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button className="primary-button auth-submit" type="submit">{mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowRight size={15} /></button>
          </form>
          <div className="auth-free"><span /> Reading is always free. No account required.</div>
        </section>
        <button className="guest-link" onClick={onGuest}>Continue as a guest <ArrowRight size={14} /></button>
      </main>
      <footer className="site-footer"><Brand /><span>Made slowly, read whenever. © 2025</span></footer>
    </div>
  );
}
