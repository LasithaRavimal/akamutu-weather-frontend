import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { weatherService } from '../../services/weatherService';
import StatCard from '../../components/StatCard';
import WeatherCard from '../../components/WeatherCard';
import LoadingSpinner from '../../components/LoadingSpinner';

const Home = () => {
  const [stats, setStats] = useState(null);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, locRes] = await Promise.all([
          weatherService.getStatistics(),
          weatherService.getLocations(),
        ]);
        setStats(statsRes.data);
        setLocations(locRes.data?.slice(0, 6) || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {/* ── Hero Section ──────────────────────────────────────────── */}
      <section className="hero-bg relative overflow-hidden min-h-[92vh] flex items-center">
        {/* Animated background circles */}
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-cyan-600/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-800/5 blur-3xl" />

        <div className="page-container relative z-10 text-center py-24">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            Sri Lanka's Open Weather Data Platform
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight animate-slide-up">
            Data{' '}
            <span className="gradient-text">Akamutu</span>
            <br />
            <span className="text-slate-300 text-4xl md:text-5xl font-bold">Weather Platform</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-fade-in leading-relaxed">
            Explore comprehensive meteorological data across Sri Lanka. 
            Real-time analytics, beautiful visualizations, and open data sharing 
            for researchers, meteorologists, and the public.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link to="/dashboard" id="hero-cta-dashboard" className="btn-primary text-lg px-8 py-4">
              🌡 Explore Dashboard
            </Link>
            <Link to="/charts" id="hero-cta-charts" className="btn-secondary text-lg px-8 py-4">
              📊 View Charts
            </Link>
          </div>

          {/* Quick stats */}
          {stats && (
            <div className="grid grid-cols-3 gap-4 mt-16 max-w-lg mx-auto animate-fade-in">
              {[
                { label: 'Locations', value: stats.totalLocations, icon: '📍' },
                { label: 'Records', value: (stats.overview?.totalRecords || 0).toLocaleString(), icon: '📈' },
                { label: 'Provinces', value: stats.provinces?.length || 0, icon: '🗺' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="glass-card p-4 text-center">
                  <div className="text-2xl mb-1">{icon}</div>
                  <div className="text-2xl font-black text-white">{value}</div>
                  <div className="text-xs text-slate-400">{label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── About Section ─────────────────────────────────────────── */}
      <section className="py-24 bg-white dark:bg-dark-bg" id="about">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="badge-blue mb-4">About the Platform</div>
              <h2 className="section-title">Open Data for Sri Lanka's Climate Future</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Data Akamutu is an open weather data platform collecting and distributing 
                meteorological data from across Sri Lanka. Our platform enables researchers, 
                government agencies, and citizens to access, analyze, and understand 
                Sri Lanka's diverse climate patterns.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '🔓', title: 'Open Access', desc: 'All data is freely accessible to the public' },
                  { icon: '🔒', title: 'Secure Admin', desc: 'JWT-authenticated admin for data management' },
                  { icon: '📊', title: 'Rich Visualizations', desc: 'Interactive charts and location maps' },
                  { icon: '🔄', title: 'Dataset Replication', desc: 'Generate data for multiple locations' },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center text-xl flex-shrink-0">{icon}</div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white">{title}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🌡', label: 'Temperature', color: 'from-orange-400 to-red-500' },
                { emoji: '🌧', label: 'Rainfall', color: 'from-blue-400 to-cyan-500' },
                { emoji: '💧', label: 'Humidity', color: 'from-cyan-400 to-teal-500' },
                { emoji: '💨', label: 'Wind Speed', color: 'from-purple-400 to-indigo-500' },
                { emoji: '📊', label: 'Pressure', color: 'from-green-400 to-emerald-500' },
                { emoji: '📍', label: '10+ Cities', color: 'from-pink-400 to-rose-500' },
              ].map(({ emoji, label, color }) => (
                <div key={label} className={`rounded-2xl bg-gradient-to-br ${color} p-6 text-white text-center shadow-card`}>
                  <div className="text-4xl mb-2">{emoji}</div>
                  <p className="font-semibold text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Statistics Section ─────────────────────────────────────── */}
      {stats && (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50" id="statistics">
          <div className="page-container">
            <div className="text-center mb-12">
              <h2 className="section-title">Platform Statistics</h2>
              <p className="section-subtitle">Real-time overview of our weather data collection</p>
            </div>
            {loading ? (
              <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <StatCard icon="📍" label="Total Locations" value={stats.totalLocations} color="blue" />
                <StatCard icon="📈" label="Total Records" value={stats.overview?.totalRecords || 0} color="green" />
                <StatCard icon="🌡" label="Avg Temperature" value={parseFloat(stats.overview?.avgTemperature?.toFixed(1) || 0)} unit="°C" color="orange" />
                <StatCard icon="🌧" label="Avg Rainfall" value={parseFloat(stats.overview?.avgRainfall?.toFixed(1) || 0)} unit="mm" color="cyan" />
                <StatCard icon="💧" label="Avg Humidity" value={parseFloat(stats.overview?.avgHumidity?.toFixed(1) || 0)} unit="%" color="purple" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Location Cards Section ─────────────────────────────────── */}
      <section className="py-24 bg-white dark:bg-dark-bg" id="locations">
        <div className="page-container">
          <div className="text-center mb-12">
            <h2 className="section-title">Featured Locations</h2>
            <p className="section-subtitle">Weather data from across Sri Lanka</p>
          </div>
          {loading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : locations.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {locations.map((loc) => (
                  <WeatherCard key={loc._id} data={loc} onClick={() => {}} />
                ))}
              </div>
              <div className="text-center mt-10">
                <Link to="/locations" className="btn-primary text-base px-8 py-3">
                  View All Locations →
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-20 text-slate-400">
              <p className="text-5xl mb-4">🌦</p>
              <p className="text-lg font-medium">No weather data yet</p>
              <p className="text-sm mt-2">Upload data via the Admin Portal to get started.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-slate-900">
        <div className="page-container text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Explore?</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Dive into Sri Lanka's climate data with our interactive dashboards and charts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/charts" className="btn-primary px-8 py-3">View Charts</Link>
            <Link to="/literature" className="btn-secondary px-8 py-3">Literature Review</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
