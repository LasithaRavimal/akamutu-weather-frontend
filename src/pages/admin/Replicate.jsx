import { useEffect, useState } from 'react';
import { weatherService } from '../../services/weatherService';
import LoadingSpinner from '../../components/LoadingSpinner';
import toast from 'react-hot-toast';

const SRI_LANKA_CITIES = [
  { name: 'Kandy', district: 'Kandy', province: 'Central Province' },
  { name: 'Kurunegala', district: 'Kurunegala', province: 'North Western Province' },
  { name: 'Matara', district: 'Matara', province: 'Southern Province' },
  { name: 'Jaffna', district: 'Jaffna', province: 'Northern Province' },
  { name: 'Galle', district: 'Galle', province: 'Southern Province' },
  { name: 'Badulla', district: 'Badulla', province: 'Uva Province' },
  { name: 'Ratnapura', district: 'Ratnapura', province: 'Sabaragamuwa Province' },
  { name: 'Anuradhapura', district: 'Anuradhapura', province: 'North Central Province' },
  { name: 'Polonnaruwa', district: 'Polonnaruwa', province: 'North Central Province' },
];

const Replicate = () => {
  const [locations, setLocations] = useState([]);
  const [sourceLocation, setSourceLocation] = useState('');
  const [selectedTargets, setSelectedTargets] = useState(SRI_LANKA_CITIES.map((c) => c.name));
  const [loading, setLoading] = useState(false);
  const [fetchingLocations, setFetchingLocations] = useState(true);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await weatherService.getLocations();
        setLocations(res.data || []);
        if (res.data?.length > 0) setSourceLocation(res.data[0]._id);
      } catch (e) { console.error(e); }
      finally { setFetchingLocations(false); }
    };
    fetchLocations();
  }, []);

  const toggleTarget = (name) => {
    setSelectedTargets((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]
    );
  };

  const handleReplicate = async () => {
    if (!sourceLocation) return toast.error('Select a source location.');
    if (selectedTargets.length === 0) return toast.error('Select at least one target location.');
    const targetWithoutSource = selectedTargets.filter((t) => t !== sourceLocation);
    if (targetWithoutSource.length === 0) return toast.error('Target cannot be the same as source.');

    setLoading(true);
    setResult(null);
    try {
      const data = await weatherService.replicate(sourceLocation, targetWithoutSource);
      setResult(data);
      toast.success(data.message);
    } catch (err) {
      const msg = err.response?.data?.message || 'Replication failed.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dataset Replication</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Clone weather data from a source location to multiple Sri Lankan cities with realistic statistical variation.
        </p>
      </div>

      {/* Info Banner */}
      <div className="card bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/30 mb-6">
        <div className="flex gap-4">
          <span className="text-3xl">ℹ️</span>
          <div>
            <h3 className="font-semibold text-blue-800 dark:text-blue-300">How Replication Works</h3>
            <p className="text-sm text-blue-700 dark:text-blue-400 mt-1 leading-relaxed">
              The replication engine reads the source location's weather profile and generates 
              statistically-randomized variants for each target city. Each city uses a predefined 
              climate profile (temperature delta, rainfall multiplier, altitude adjustment, etc.) 
              to produce realistic, geographically-appropriate data.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Source selector */}
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">① Select Source Location</h2>
          {fetchingLocations ? (
            <LoadingSpinner size="sm" text="Loading locations..." />
          ) : locations.length === 0 ? (
            <p className="text-slate-400 text-sm">No locations found. Upload data first.</p>
          ) : (
            <div className="space-y-2">
              {locations.map((loc) => (
                <label
                  key={loc._id}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 transition-all duration-200 ${
                    sourceLocation === loc._id
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
                      : 'border-slate-200 dark:border-dark-border hover:border-slate-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="sourceLocation"
                    value={loc._id}
                    checked={sourceLocation === loc._id}
                    onChange={(e) => setSourceLocation(e.target.value)}
                    className="text-primary-500"
                    id={`source-${loc._id}`}
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{loc._id}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {loc.district} · {loc.count?.toLocaleString()} records
                    </p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Target selector */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">② Select Target Locations</h2>
            <div className="flex gap-2">
              <button onClick={() => setSelectedTargets(SRI_LANKA_CITIES.map((c) => c.name))} className="text-xs text-primary-500 hover:text-primary-400">
                All
              </button>
              <span className="text-slate-400">|</span>
              <button onClick={() => setSelectedTargets([])} className="text-xs text-red-500 hover:text-red-400">
                None
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {SRI_LANKA_CITIES.map((city) => {
              const isSameAsSource = city.name === sourceLocation;
              const isChecked = selectedTargets.includes(city.name);
              return (
                <label
                  key={city.name}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 transition-all duration-200 ${
                    isSameAsSource
                      ? 'border-slate-100 dark:border-slate-800 opacity-40 cursor-not-allowed'
                      : isChecked
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/10'
                      : 'border-slate-200 dark:border-dark-border hover:border-slate-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked && !isSameAsSource}
                    onChange={() => !isSameAsSource && toggleTarget(city.name)}
                    disabled={isSameAsSource}
                    className="text-emerald-500"
                    id={`target-${city.name}`}
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{city.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{city.province}</p>
                  </div>
                  {isSameAsSource && <span className="badge-blue text-xs">Source</span>}
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Replicate button */}
      <div className="mt-6">
        <button
          id="replicate-btn"
          onClick={handleReplicate}
          disabled={loading || !sourceLocation || selectedTargets.length === 0}
          className="btn-success w-full py-4 text-base flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Replicating dataset...
            </>
          ) : (
            <>🔄 Replicate to {selectedTargets.filter((t) => t !== sourceLocation).length} Location(s)</>
          )}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="mt-6 card animate-slide-up">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            {result.success ? '✅ Replication Complete' : '❌ Replication Failed'}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">{result.message}</p>
          {result.data?.details?.length > 0 && (
            <div className="space-y-2">
              {result.data.details.map((d) => (
                <div key={d.location} className={`flex items-center gap-3 p-3 rounded-xl ${d.status === 'success' ? 'bg-green-50 dark:bg-green-900/10' : 'bg-red-50 dark:bg-red-900/10'}`}>
                  <span>{d.status === 'success' ? '✅' : '❌'}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{d.location}</p>
                    {d.status === 'success' ? (
                      <p className="text-xs text-green-600 dark:text-green-400">
                        {d.insertedCount?.toLocaleString()} of {d.totalRecords?.toLocaleString()} records inserted
                      </p>
                    ) : (
                      <p className="text-xs text-red-600 dark:text-red-400">{d.error}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Replicate;
