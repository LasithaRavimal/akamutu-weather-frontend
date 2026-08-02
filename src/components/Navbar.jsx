import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useState } from 'react';

const Navbar = () => {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/locations', label: 'Locations' },
    { to: '/charts', label: 'Charts' },
    { to: '/literature', label: 'Literature' },
    { to: '/about', label: 'About' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-dark-bg/90 backdrop-blur-lg border-b border-slate-200 dark:border-dark-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-glow-blue">
              <span className="text-white text-lg">🌦</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-slate-900 dark:text-white text-sm leading-tight">Data Akamutu</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">Weather Platform</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  isActive ? 'nav-link-active' : 'nav-link'
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* Admin buttons */}
            {isAdmin ? (
              <div className="hidden md:flex items-center gap-2">
                <button
                  onClick={() => navigate('/admin')}
                  className="btn-primary text-sm py-2 px-4"
                >
                  Admin Portal
                </button>
                <button
                  onClick={logout}
                  className="btn-secondary text-sm py-2 px-4"
                >
                  Logout
                </button>
              </div>
            ) : !isAuthenticated ? (
              <Link
                to="/admin/login"
                className="hidden md:inline-flex btn-primary text-sm py-2 px-4"
              >
                Admin Login
              </Link>
            ) : null}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((p) => !p)}
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 pt-2 animate-slide-up border-t border-slate-200 dark:border-dark-border mt-2">
            <div className="flex flex-col gap-1">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    isActive ? 'nav-link-active' : 'nav-link'
                  }
                >
                  {label}
                </NavLink>
              ))}
              {isAdmin ? (
                <>
                  <button
                    onClick={() => { navigate('/admin'); setMobileOpen(false); }}
                    className="btn-primary text-sm mt-2"
                  >
                    Admin Portal
                  </button>
                  <button onClick={logout} className="btn-secondary text-sm mt-1">Logout</button>
                </>
              ) : !isAuthenticated ? (
                <Link
                  to="/admin/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary text-sm mt-2"
                >
                  Admin Login
                </Link>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
