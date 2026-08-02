import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <span className="text-xl">🌦</span>
              </div>
              <div>
                <p className="text-white font-bold text-lg">Data Akamutu</p>
                <p className="text-slate-400 text-xs">Weather Data Platform</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Sri Lanka's open weather data platform — providing accurate, real-time meteorological 
              data for research, analysis, and public access.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/dashboard', label: 'Dashboard' },
                { to: '/locations', label: 'Locations' },
                { to: '/charts', label: 'Charts' },
                { to: '/literature', label: 'Literature' },
                { to: '/about', label: 'About' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Data Info */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Data</h4>
            <ul className="space-y-2 text-sm">
              <li>🌡 Temperature</li>
              <li>💧 Rainfall & Humidity</li>
              <li>💨 Wind Speed</li>
              <li>📊 Pressure</li>
              <li>📍 10+ Sri Lankan Cities</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} Data Akamutu Weather Platform. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              API Online
            </span>
            <span>🇱🇰 Sri Lanka</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
