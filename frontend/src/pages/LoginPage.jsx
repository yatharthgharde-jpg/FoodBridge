import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../layouts/MainLayout';
import { HeartHandshake, LogIn, Key, Mail, ShieldAlert, Sparkles, UserCheck } from 'lucide-react';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, password);
      redirectUser(user.role);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to sign in. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const redirectUser = (role) => {
    switch (role) {
      case 'donor': navigate('/donor/dashboard'); break;
      case 'ngo': navigate('/ngo/dashboard'); break;
      case 'volunteer': navigate('/volunteer/dashboard'); break;
      case 'admin': navigate('/admin/dashboard'); break;
      default: navigate('/');
    }
  };

  const handleDemoLogin = async (demoEmail, demoRole) => {
    setEmail(demoEmail);
    setPassword('password123');
    setError('');
    setLoading(true);

    try {
      const user = await login(demoEmail, 'password123');
      redirectUser(user.role);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed demo login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-md w-full space-y-6">
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 font-heading">Welcome Back to FoodBridge</h2>
            <p className="text-xs text-slate-500">Sign in to access your role-based redistribution portal</p>
          </div>

          {/* Quick Demo Login Preset Buttons */}
          <div className="bg-emerald-950 text-white p-4 rounded-2xl shadow-sm space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <Sparkles className="w-4 h-4" />
              <span>One-Click Demo Login Accounts</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleDemoLogin('donor@foodbridge.com', 'donor')}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-left transition-colors"
              >
                <div className="font-bold text-amber-400">Food Donor</div>
                <div className="text-[10px] text-slate-400 truncate">donor@foodbridge.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('ngo@foodbridge.com', 'ngo')}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-left transition-colors"
              >
                <div className="font-bold text-emerald-400">Verified NGO</div>
                <div className="text-[10px] text-slate-400 truncate">ngo@foodbridge.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('volunteer@foodbridge.com', 'volunteer')}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-left transition-colors"
              >
                <div className="font-bold text-blue-400">Volunteer</div>
                <div className="text-[10px] text-slate-400 truncate">volunteer@foodbridge.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('admin@foodbridge.com', 'admin')}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-left transition-colors"
              >
                <div className="font-bold text-purple-400">Platform Admin</div>
                <div className="text-[10px] text-slate-400 truncate">admin@foodbridge.com</div>
              </button>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@example.com"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-emerald-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
                <LogIn className="w-4 h-4" />
              </button>
            </form>

            <div className="text-center text-xs text-slate-500">
              Don't have an account?{' '}
              <Link to="/register" className="font-bold text-emerald-600 hover:underline">
                Register as Donor, NGO, or Volunteer
              </Link>
            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
};

export default LoginPage;
