import { useEffect, useState } from 'react';
import { weatherService } from '../../services/weatherService';
import LoadingSpinner from '../../components/LoadingSpinner';
import { format } from 'date-fns';

const UploadHistory = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState(null); // { id, name, location }
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchHistory = async (p = 1) => {
    setLoading(true);
    try {
      const res = await weatherService.getUploadHistory({ page: p, limit: 15 });
      setLogs(res.data || []);
      setTotal(res.total || 0);
      setPages(res.pages || 1);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchHistory(page); }, [page]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleDeleteLog = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await weatherService.deleteUploadLog(deleteTarget.id);
      showToast(res.message || 'Upload log deleted.');
      setDeleteTarget(null);
      fetchHistory(page);
    } catch (err) {
      showToast(err.response?.data?.message || 'Delete failed.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const statusBadge = (status) => {
    const map = {
      success: 'badge-green',
      partial: 'badge-yellow',
      failed: 'badge-red',
    };
    return <span className={`badge ${map[status] || 'badge-blue'}`}>{status}</span>;
  };

  return (
    <div className="animate-fade-in">
      {/* Toast notification */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-xl text-white text-sm font-medium transition-all
          ${toast.type === 'error' ? 'bg-red-500' : 'bg-emerald-500'}`}>
          {toast.type === 'error' ? '❌' : '✅'} {toast.msg}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 border border-red-100 dark:border-red-900/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-xl">
                🗑️
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Delete Upload?</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">This cannot be undone</p>
              </div>
            </div>
            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 mb-5 space-y-1">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <span className="font-semibold">File:</span> {deleteTarget.name}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <span className="font-semibold">Location:</span> {deleteTarget.location || 'Unknown'}
              </p>
              <p className="text-xs text-red-600 dark:text-red-400 mt-2">
                ⚠️ All weather records for <strong>{deleteTarget.location}</strong> uploaded around this time will also be deleted.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 btn-secondary py-2"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteLog}
                disabled={deleting}
                className="flex-1 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {deleting ? <><LoadingSpinner size="sm" /> Deleting…</> : '🗑️ Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Upload History</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {total.toLocaleString()} total uploads
          </p>
        </div>
        <button onClick={() => fetchHistory(page)} className="btn-secondary text-sm">
          🔄 Refresh
        </button>
      </div>

      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16"><LoadingSpinner size="md" /></div>
        ) : logs.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <p className="text-4xl mb-3">📋</p>
            <p className="font-medium">No uploads yet</p>
            <p className="text-sm mt-1">Upload a JSON file to get started</p>
          </div>
        ) : (
          <div className="table-wrapper rounded-none border-0">
            <table className="w-full text-sm">
              <thead className="table-header">
                <tr>
                  {['File Name', 'Location', 'Uploaded By', 'Records', 'Inserted', 'Duplicates', 'Status', 'Date', 'Action'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log._id} className="table-row">
                    <td className="px-4 py-3 max-w-[200px]">
                      <p className="font-medium text-slate-900 dark:text-white truncate" title={log.originalName}>
                        {log.originalName}
                      </p>
                      <p className="text-xs text-slate-400">{(log.fileSize / 1024).toFixed(1)} KB</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{log.location || '—'}</td>
                    <td className="px-4 py-3">
                      <p className="text-slate-900 dark:text-white">{log.uploadedBy?.name || 'Unknown'}</p>
                      <p className="text-xs text-slate-400">{log.uploadedBy?.email}</p>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">{log.recordCount?.toLocaleString()}</td>
                    <td className="px-4 py-3 font-mono text-green-500">{log.insertedCount?.toLocaleString()}</td>
                    <td className="px-4 py-3 font-mono text-yellow-500">{log.duplicateCount?.toLocaleString()}</td>
                    <td className="px-4 py-3">{statusBadge(log.status)}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {format(new Date(log.createdAt), 'MMM dd, yyyy HH:mm')}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setDeleteTarget({ id: log._id, name: log.originalName, location: log.location })}
                        title="Delete this upload and its records"
                        className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        🗑️ Delete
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
            <p className="text-sm text-slate-400">Page {page} of {pages}</p>
            <div className="flex gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary py-1.5 px-3 text-sm disabled:opacity-40">← Prev</button>
              <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} className="btn-secondary py-1.5 px-3 text-sm disabled:opacity-40">Next →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadHistory;
