import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Brain, Lock, Mail, User, Building, ArrowRight, AlertCircle } from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'STUDENT',
    institution: '',
    skills: '',
    location: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-16 flex items-center justify-center px-4">
      <div className="max-w-lg w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-4">
            <Brain size={24} className="text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Join SolutionHub AI</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Connect societal challenges with solutions & mentors</p>
        </div>

        {/* Form Card */}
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
                <label className="form-label text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Full Name *</label>
                <div className="input-group">
                  <span className="input-group-text theme-input border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Arjun Sharma"
                    className="form-control theme-input border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:border-indigo-500 shadow-none"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Email Address *</label>
                <div className="input-group">
                  <span className="input-group-text theme-input border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="arjun@university.edu"
                    className="form-control theme-input border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:border-indigo-500 shadow-none"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Password *</label>
                <div className="input-group">
                  <span className="input-group-text theme-input border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Minimum 6 characters"
                    className="form-control theme-input border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:border-indigo-500 shadow-none"
                  />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-6">
                  <label className="form-label text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Role *</label>
                  <select
                    value={formData.role}
                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                    className="form-select theme-input border-slate-300 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:border-indigo-500 shadow-none cursor-pointer"
                  >
                    <option value="STUDENT" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">🎓 Student</option>
                    <option value="FACULTY" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">🏛️ Faculty</option>
                    <option value="INDUSTRY" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">🏢 Industry Partner</option>
                    <option value="CITIZEN" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">🌍 Citizen / Community</option>
                    <option value="ADMIN" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">👑 Admin</option>
                  </select>
                </div>

                <div className="col-6">
                  <label className="form-label text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Institution / Org</label>
                  <div className="input-group">
                    <span className="input-group-text theme-input border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400">
                      <Building size={14} />
                    </span>
                    <input
                      type="text"
                      value={formData.institution}
                      onChange={e => setFormData({ ...formData, institution: e.target.value })}
                      placeholder="IIT Madras"
                      className="form-control theme-input border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:border-indigo-500 shadow-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Skills & Expertise</label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={e => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="IoT, Python, Machine Learning, React (comma separated)"
                  className="form-control theme-input border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:border-indigo-500 shadow-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full btn btn-primary bg-gradient-to-r from-indigo-600 to-purple-600 border-0 py-3 rounded-xl font-bold text-sm d-flex justify-content-center align-items-center gap-2 hover:opacity-95 shadow-lg shadow-indigo-500/20 text-white"
              >
                {submitting ? 'Creating Account...' : 'Create Account'} <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-4 text-center">
              <span className="text-slate-600 dark:text-slate-400 text-xs">Already registered? </span>
              <Link to="/login" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 text-xs font-bold">
                Sign in here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
