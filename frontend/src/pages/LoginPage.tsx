import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Brain, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickLogin = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="min-h-screen py-16 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Logo Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-4">
            <Brain size={24} className="text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Welcome Back</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Sign in to your SOLUTIONHUB AI account</p>
        </div>

        {/* Card */}
        <div className="card glass border border-[var(--border-main)] rounded-4 shadow-lg overflow-hidden theme-card">
          <div className="card-body p-4 p-sm-5">
            {error && (
              <div className="alert alert-danger d-flex align-items-center gap-2 text-sm mb-4 bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-300 rounded-3" role="alert">
                <AlertCircle size={16} className="shrink-0" />
                <div>{error}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="mb-3">
                <label className="form-label text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text theme-input border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="user@solutionhub.ai"
                    className="form-control theme-input border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:border-indigo-500 shadow-none"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Password</label>
                <div className="input-group">
                  <span className="input-group-text theme-input border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="form-control theme-input border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:border-indigo-500 shadow-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full btn btn-primary bg-gradient-to-r from-indigo-600 to-purple-600 border-0 py-3 rounded-xl font-bold text-sm d-flex justify-content-center align-items-center gap-2 hover:opacity-95 shadow-lg shadow-indigo-500/20 text-white"
              >
                {submitting ? 'Signing in...' : 'Sign In'} <ArrowRight size={16} />
              </button>
            </form>

            {/* Quick Demo Fill Buttons */}
            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10 text-center">
              <div className="text-xs text-slate-500 mb-2 font-medium">Quick Demo Login:</div>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('admin@solutionhub.ai', 'admin123')}
                  className="btn btn-sm btn-outline-secondary text-xs text-indigo-600 dark:text-indigo-300 border-slate-300 dark:border-white/10 hover:bg-indigo-500/10"
                >
                  👑 Admin
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('student@solutionhub.ai', 'student123')}
                  className="btn btn-sm btn-outline-secondary text-xs text-indigo-600 dark:text-indigo-300 border-slate-300 dark:border-white/10 hover:bg-indigo-500/10"
                >
                  🎓 Student
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('faculty@solutionhub.ai', 'faculty123')}
                  className="btn btn-sm btn-outline-secondary text-xs text-indigo-600 dark:text-indigo-300 border-slate-300 dark:border-white/10 hover:bg-indigo-500/10"
                >
                  👨‍🏫 Faculty
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('uniadmin@iitm.ac.in', 'admin123')}
                  className="btn btn-sm btn-outline-secondary text-xs text-indigo-600 dark:text-indigo-300 border-slate-300 dark:border-white/10 hover:bg-indigo-500/10"
                >
                  🏛️ University
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('industry@solutionhub.ai', 'industry123')}
                  className="btn btn-sm btn-outline-secondary text-xs text-indigo-600 dark:text-indigo-300 border-slate-300 dark:border-white/10 hover:bg-indigo-500/10"
                >
                  🏢 Industry
                </button>
              </div>
            </div>

            <div className="mt-4 text-center">
              <span className="text-slate-600 dark:text-slate-400 text-xs">Don't have an account? </span>
              <Link to="/register" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 text-xs font-bold">
                Register here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
