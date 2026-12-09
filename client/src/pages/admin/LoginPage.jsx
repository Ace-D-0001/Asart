import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const { login } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      await login({ email, password });
      success('Welcome back, Asadullah.');
      navigate(from, { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('admin@asadullah.com');
    setPassword('Admin@2024');
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center py-12 px-6 lg:px-8 font-condensed">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-block group">
          <span className="font-extrabold text-4xl sm:text-5xl tracking-tight uppercase text-white group-hover:text-gray-300 transition-colors">
            ASADULLAH
          </span>
          <span className="block text-[11px] tracking-[0.25em] uppercase text-gray-400 font-light mt-1">
            Studio Management System
          </span>
        </Link>
        <div className="pt-2">
          <span className="inline-block px-3 py-1 bg-white/10 text-gray-300 text-xs uppercase tracking-widest font-mono border border-white/15">
            /asadullah/login
          </span>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-neutral-950 p-8 sm:p-10 border border-white/20 shadow-2xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-xl font-bold uppercase tracking-wider text-white">
              Studio CMS Authentication
            </h2>
            <p className="text-xs text-gray-400 font-light mt-1">
              Sign in to update Works, Studio bio, Awards, Publications & Contact info.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-950/80 border border-red-500/50 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@asadullah.com"
                className="w-full bg-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-white text-black hover:bg-gray-200 py-3.5 px-6 uppercase text-xs tracking-[0.2em] font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{submitting ? 'Authenticating...' : 'Sign In to Studio CMS'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Quick Demo Credentials Helper */}
          <div className="pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-white/5 hover:bg-white/10 text-gray-300 text-xs uppercase tracking-wider transition-colors border border-white/15"
            >
              <ShieldCheck className="w-4 h-4 text-gray-400" />
              <span>Fill Demo Credentials (admin@asadullah.com)</span>
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors"
          >
            ← Return to Public Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
