import { useEffect, useState } from 'react';
import { weatherService } from '../../services/weatherService';
import StatCard from '../../components/StatCard';
import SearchFilter from '../../components/SearchFilter';
import LoadingSpinner from '../../components/LoadingSpinner';
import { format } from 'date-fns';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [records, setRecords] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await weatherService.getStatistics();
        setStats(res.data);
      } catch (e) { console.error(e); }
    };
    fetchStats();
  }, []);

  useEffect(() => {
    const fetchRecords = async () => {
      setLoading(true);
      try {
        const res = await weatherService.getWeather({ ...filters, page, limit: 15 });
        setRecords(res.data);
        setTotal(res.total);
        setPages(res.pages);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetchRecords();
  }, [filters, page]);

  const handleFilterChange = (f) => {
    setFilters(f);
    setPage(1);
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Weather Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Browse and filter Sri Lanka weather data</p>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatCard icon="📍" label="Locations" value={stats.totalLocations} color="blue" />
          <StatCard icon="📈" label="Records" value={stats.overview?.totalRecords || 0} color="green" />
          <StatCard icon="🌡" label="Avg Temp" value={parseFloat(stats.overview?.avgTemperature?.toFixed(1) || 0)} unit="°C" color="orange" />
          <StatCard icon="🌧" label="Avg Rain" value={parseFloat(stats.overview?.avgRainfall?.toFixed(1) || 0)} unit="mm" color="cyan" />
          <StatCard icon="💧" label="Avg Humidity" value={parseFloat(stats.overview?.avgHumidity?.toFixed(1) || 0)} unit="%" color="purple" />
        </div>
      )}

      {/* Search and Filters */}
      <SearchFilter onFilterChange={handleFilterChange} />

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-border flex items-center justify-between">
          <h2 className="font-bold text-slate-900 dark:text-white">
            Weather Records <span className="text-slate-400 font-normal text-sm ml-2">({total.toLocaleString()} total)</span>
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="md" />
          </div>
        ) : records.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-medium">No records found</p>
          </div>
        ) : (
          <div className="table-wrapper rounded-none border-0">
            <table className="w-full text-sm">
              <thead className="table-header">
                <tr>
                  {['Location', 'District', 'Province', 'Date', 'Temp (°C)', 'Humidity (%)', 'Rainfall (mm)', 'Wind (km/h)', 'Pressure (hPa)'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r._id} className="table-row">
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{r.location}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{r.district}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{r.province}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {format(new Date(r.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-4 py-3 font-mono text-orange-500 dark:text-orange-400">{r.temperature?.toFixed(1)}</td>
                    <td className="px-4 py-3 font-mono text-blue-500 dark:text-blue-400">{r.humidity?.toFixed(1)}</td>
                    <td className="px-4 py-3 font-mono text-cyan-500 dark:text-cyan-400">{r.rainfall?.toFixed(1)}</td>
                    <td className="px-4 py-3 font-mono text-purple-500 dark:text-purple-400">{r.windSpeed?.toFixed(1)}</td>
                    <td className="px-4 py-3 font-mono text-green-500 dark:text-green-400">{r.pressure?.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="px-6 py-4 border-t border-slate-100 dark:border-dark-border flex items-center justify-between">
            <p className="text-sm text-slate-400">
              Page {page} of {pages}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary py-1.5 px-3 text-sm disabled:opacity-40"
              >
                ← Prev
              </button>
              <button
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
                disabled={page === pages}
                className="btn-secondary py-1.5 px-3 text-sm disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
