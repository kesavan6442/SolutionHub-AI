import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Brain, LogOut, PlusCircle, Search, UserCheck, Sun, Moon, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { user, isAuthenticated, logout, login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const demoCredentials: Record<string, string> = {
    'student@solutionhub.ai': 'student123',
    'faculty@solutionhub.ai': 'faculty123',
    'uniadmin@iitm.ac.in': 'admin123',
    'industry@solutionhub.ai': 'industry123',
    'admin@solutionhub.ai': 'admin123',
  };

  const handleRoleSwitch = (roleEmail: string) => {
    const password = demoCredentials[roleEmail] || `${roleEmail.split('@')[0]}123`;
    login(roleEmail, password)
      .then(() => navigate('/dashboard'))
      .catch(() => alert(`Demo switch failed for ${roleEmail}`));
  };

  const isActive = (path: string) => location.pathname === path;

  // Get initials (e.g., Arjun Sharma -> AS)
  const getInitials = (nameStr: string) => {
    const parts = nameStr.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return (nameStr.slice(0, 2)).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 h-[72px] flex items-center transition-colors">
      <div className="site-shell w-full">
        <div className="flex items-center justify-between h-full gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-8 h-8 rounded-xl border border-indigo-200 bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Brain size={16} />
              </div>
              <span className="font-extrabold text-[1.7rem] leading-none tracking-tight text-slate-900">
                SOLUTION<span className="text-indigo-600">HUB</span>
                <span className="ml-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded-md align-middle">AI</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/challenges"
                className={`text-sm transition-colors ${
                  isActive('/challenges') || isActive('/')
                    ? 'text-indigo-600 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                Marketplace
              </Link>
              <Link
                to="/dashboard"
                className={`text-sm transition-colors ${
                  isActive('/dashboard')
                    ? 'text-indigo-600 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                Dashboard
              </Link>
            </nav>
          </div>

          <div className="hidden lg:flex items-center flex-1 max-w-[380px] ml-auto mr-4">
            <div
              onClick={() => navigate('/search')}
              className="w-full flex items-center gap-2 px-3.5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-400 text-xs font-medium cursor-pointer transition-colors"
            >
              <Search size={14} />
              <span className="flex-1 text-slate-500">Search</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
              className="p-2 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} className="text-amber-500" />}
            </button>

            <div className="dropdown hidden sm:block">
              <button
                className="text-xs text-slate-700 border border-slate-200 bg-white hover:bg-slate-50 rounded-xl px-3 py-2 flex items-center gap-1.5 font-semibold"
                type="button"
                data-bs-toggle="dropdown"
              >
                <UserCheck size={13} className="text-slate-500" />
                <span>Roles</span>
                <ChevronDown size={12} className="text-slate-400" />
              </button>
              <ul className="dropdown-menu dropdown-menu-end text-xs rounded-xl p-1 mt-1">
                <li><button className="dropdown-item rounded-lg py-2" onClick={() => handleRoleSwitch('student@solutionhub.ai')}>🎓 Student</button></li>
                <li><button className="dropdown-item rounded-lg py-2" onClick={() => handleRoleSwitch('faculty@solutionhub.ai')}>👨‍🏫 Faculty</button></li>
                <li><button className="dropdown-item rounded-lg py-2" onClick={() => handleRoleSwitch('uniadmin@iitm.ac.in')}>🏛️ University</button></li>
                <li><button className="dropdown-item rounded-lg py-2" onClick={() => handleRoleSwitch('industry@solutionhub.ai')}>🏢 Industry</button></li>
                <li><button className="dropdown-item rounded-lg py-2" onClick={() => handleRoleSwitch('admin@solutionhub.ai')}>⚡ Admin</button></li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/report')}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all"
            >
              <PlusCircle size={15} />
              <span>Report</span>
            </button>

            {isAuthenticated && user ? (
              <div className="flex items-center gap-2 pl-1">
                <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold flex items-center justify-center text-[11px]">
                  {getInitials(user.name)}
                </div>
                <div className="hidden xl:flex flex-col text-left">
                  <span className="text-xs font-semibold text-slate-900">{user.name}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-indigo-600">{user.role}</span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Sign Out"
                  className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors rounded-lg hover:bg-slate-100"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm text-slate-700 hover:text-slate-900 font-semibold px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
