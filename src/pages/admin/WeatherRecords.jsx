import { useEffect, useState } from 'react';
import { weatherService } from '../../services/weatherService';
import SearchFilter from '../../components/SearchFilter';
import LoadingSpinner from '../../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

const WeatherRecords = () => {
  const [records, setRecords]   = useState([]);
  const [total, setTotal]       = useState(0);
  const [page, setPage]         = useState(1);
  const [pages, setPages]       = useState(1);
  const [loading, setLoading]   = useState(true);
  const [filters, setFilters]   = useState({});
  const [locations, setLocations] = useState([]);

  // Single-record delete
  const [deleteId, setDeleteId]   = useState(null);
  const [deleting, setDeleting]   = useState(false);

  // Delete-by-location state
  const [showLocDelete, setShowLocDelete]   = useState(false);
  const [locToDelete, setLocToDelete]       = useState('');
  const [confirmText, setConfirmText]       = useState('');
  const [deletingLoc, setDeletingLoc]       = useState(false);

  const fetchRecords = async (f = filters, p = page) => {
    setLoading(true);
    try {
      const res = await weatherService.getWeather({ ...f, page: p, limit: 15 });
      setRecords(res.data);
      setTotal(res.total);
      setPages(res.pages);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const fetchLocations = async () => {
    try {
      const res = await weatherService.getLocations();
      setLocations(res.data || []);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchRecords(filters, page); }, [filters, page]);
  useEffect(() => { fetchLocations(); }, []);

  const handleFilterChange = (f) => { setFilters(f); setPage(1); };

  // ── Delete single record ─────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      await weatherService.deleteRecord(id);
      toast.success('Record deleted.');
      setDeleteId(null);
      fetchRecords(filters, page);
    } catch (e) {
      toast.error('Failed to delete record.');
    } finally {
      setDeleting(false);
    }
  };

  // ── Delete all records for a location ───────────────────────────────────────
  const handleDeleteByLocation = async () => {
    if (confirmText !== locToDelete) {
      toast.error(`Type "${locToDelete}" to confirm.`);
      return;
    }
    setDeletingLoc(true);
    try {
      const res = await weatherService.deleteByLocation(locToDelete);
      toast.success(res.message || `Deleted records for ${locToDelete}.`);
      setShowLocDelete(false);
      setLocToDelete('');
      setConfirmText('');
      fetchRecords(filters, 1);
      fetchLocations();
      setPage(1);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed.');
    } finally {
      setDeletingLoc(false);
    }
  };

  return (
    <div className="animate-fade-in">

      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Weather Records</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {total.toLocaleString()} total records
          </p>
        </div>
        <button
          onClick={() => { setShowLocDelete(true); setLocToDelete(''); setConfirmText(''); }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm transition-colors shadow"
        >
          🗑️ Delete by Location
        </button>
      </div>

      {/* ── Delete-by-Location Modal ─────────────────────────────────────────── */}
      {showLocDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 border border-red-100 dark:border-red-900/30">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-xl">🗑️</div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Delete All Records by Location</h3>
                <p className="text-sm text-red-500">⚠️ Permanently deletes ALL data for the chosen location</p>
              </div>
            </div>

            {/* Location Selector */}
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Location
            </label>
            <select
              value={locToDelete}
              onChange={(e) => { setLocToDelete(e.target.value); setConfirmText(''); }}
              className="w-full rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card text-slate-900 dark:text-white px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="">— choose a location —</option>
              {locations.map((loc) => (
                <option key={loc._id} value={loc._id}>
                  {loc._id} ({loc.count?.toLocaleString()} records)
                </option>
              ))}
            </select>

            {locToDelete && (
              <>
                <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-3 mb-4 text-sm text-red-700 dark:text-red-300">
                  This will delete <strong>all {locations.find(l => l._id === locToDelete)?.count?.toLocaleString()} records</strong> for <strong>{locToDelete}</strong>. This cannot be undone.
                </div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Type <code className="bg-slate-100 dark:bg-dark-border px-1 rounded">{locToDelete}</code> to confirm
                </label>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={`Type "${locToDelete}" here`}
                  className="w-full rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card text-slate-900 dark:text-white px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => { setShowLocDelete(false); setLocToDelete(''); setConfirmText(''); }}
                className="flex-1 btn-secondary py-2"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteByLocation}
                disabled={!locToDelete || confirmText !== locToDelete || deletingLoc}
                className="flex-1 py-2 rounded-xl bg-red-500 hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {deletingLoc ? <><LoadingSpinner size="sm" /> Deleting…</> : '🗑️ Delete All'}
              </button>
            </div>
          </div>
        </div>
      )}

      <SearchFilter onFilterChange={handleFilterChange} />

      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16"><LoadingSpinner size="md" /></div>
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
                  {['Location', 'District', 'Date', 'Temp', 'Humidity', 'Rainfall', 'Wind', 'Pressure', 'Source', 'Action'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r._id} className="table-row">
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{r.location}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{r.district}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {format(new Date(r.date), 'MMM dd, yyyy')}
                    </td>
                    <td className="px-4 py-3 font-mono text-orange-400">{r.temperature?.toFixed(1)}°</td>
                    <td className="px-4 py-3 font-mono text-blue-400">{r.humidity?.toFixed(0)}%</td>
                    <td className="px-4 py-3 font-mono text-cyan-400">{r.rainfall?.toFixed(1)}mm</td>
                    <td className="px-4 py-3 font-mono text-purple-400">{r.windSpeed?.toFixed(1)}</td>
                    <td className="px-4 py-3 font-mono text-green-400">{r.pressure?.toFixed(0)}</td>
                    <td className="px-4 py-3">
                      <span className={`badge text-xs ${r.isReplicated ? 'badge-yellow' : 'badge-blue'}`}>
                        {r.isReplicated ? 'Replicated' : 'Uploaded'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setDeleteId(r._id)}
                        className="text-red-500 hover:text-red-400 hover:bg-red-500/10 px-2 py-1 rounded-lg transition-colors text-xs font-medium"
                      >
                        🗑️ Del
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pages > 1 && (
          <div className="px-6 py-4 border-t border-slate-100 dark:border-dark-border flex items-center justify-between">
            <p className="text-sm text-slate-400">Page {page} of {pages} ({total.toLocaleString()} records)</p>
            <div className="flex gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary py-1.5 px-3 text-sm disabled:opacity-40">← Prev</button>
              <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} className="btn-secondary py-1.5 px-3 text-sm disabled:opacity-40">Next →</button>
            </div>
          </div>
        )}
      </div>

      {/* ── Delete Single Record Modal ───────────────────────────────────────── */}
      {deleteId && (
        <div className="loading-overlay">
          <div className="card max-w-sm w-full mx-4 text-center animate-slide-up">
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Delete Record?</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="btn-secondary flex-1">Cancel</button>
              <button
                onClick={() => handleDelete(deleteId)}
                disabled={deleting}
                className="btn-danger flex-1"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherRecords;
