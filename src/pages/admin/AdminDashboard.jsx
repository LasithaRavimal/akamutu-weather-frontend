import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { weatherService } from '../../services/weatherService';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, historyRes] = await Promise.all([
          weatherService.getStatistics(),
          weatherService.getUploadHistory({ limit: 5 }),
        ]);
        setStats(statsRes.data);
        setHistory(historyRes.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>;

  return (
    <div className="animate-fade-in space-y-8">
      {/* Welcome */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <Link to="/admin/upload" className="btn-primary flex items-center gap-2">
          <span>📤</span> Upload Data
        </Link>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard icon="📍" label="Locations" value={stats.totalLocations} color="blue" />
          <StatCard icon="📈" label="Total Records" value={stats.overview?.totalRecords || 0} color="green" />
          <StatCard icon="🌡" label="Avg Temperature" value={parseFloat(stats.overview?.avgTemperature?.toFixed(1) || 0)} unit="°C" color="orange" />
          <StatCard icon="🌧" label="Avg Rainfall" value={parseFloat(stats.overview?.avgRainfall?.toFixed(1) || 0)} unit="mm" color="cyan" />
          <StatCard icon="💧" label="Avg Humidity" value={parseFloat(stats.overview?.avgHumidity?.toFixed(1) || 0)} unit="%" color="purple" />
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { to: '/admin/upload', icon: '📤', label: 'Upload JSON', desc: 'Import weather data', color: 'blue' },
          { to: '/admin/replicate', icon: '🔄', label: 'Replicate', desc: 'Clone to 9 cities', color: 'green' },
          { to: '/admin/records', icon: '🗂', label: 'Records', desc: 'Manage all data', color: 'purple' },
          { to: '/admin/history', icon: '📋', label: 'History', desc: 'Upload logs', color: 'orange' },
        ].map(({ to, icon, label, desc }) => (
          <Link key={to} to={to} className="card hover:-translate-y-1 group text-center p-5">
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">{icon}</div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">{label}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{desc}</p>
          </Link>
        ))}
      </div>

      {/* Provinces Overview */}
      {stats?.provinces?.length > 0 && (
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Province Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {stats.provinces.map((p) => (
              <div key={p._id} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                <p className="font-semibold text-slate-900 dark:text-white text-sm">{p._id}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {p.locations?.length || 0} location(s) · {p.count?.toLocaleString()} records
                </p>
                <div className="flex gap-3 mt-2">
                  <span className="text-xs text-orange-400">🌡 {p.avgTemperature?.toFixed(1)}°C</span>
                  <span className="text-xs text-cyan-400">🌧 {p.avgRainfall?.toFixed(1)}mm</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Uploads */}
      {history.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Uploads</h2>
            <Link to="/admin/history" className="text-sm text-primary-500 hover:text-primary-400">View all →</Link>
          </div>
          <div className="space-y-3">
            {history.map((log) => (
              <div key={log._id} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                <div className="text-2xl">
                  {log.status === 'success' ? '✅' : log.status === 'partial' ? '⚠️' : '❌'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{log.originalName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {log.location} · {log.insertedCount} records · {new Date(log.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`badge ${log.status === 'success' ? 'badge-green' : log.status === 'partial' ? 'badge-yellow' : 'badge-red'}`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
