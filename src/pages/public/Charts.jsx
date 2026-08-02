import { useEffect, useState } from 'react';
import { weatherService } from '../../services/weatherService';
import TemperatureChart from '../../components/charts/TemperatureChart';
import RainfallChart from '../../components/charts/RainfallChart';
import HumidityChart from '../../components/charts/HumidityChart';
import MonthlyAvgChart from '../../components/charts/MonthlyAvgChart';
import LocationCompareChart from '../../components/charts/LocationCompareChart';
import LoadingSpinner from '../../components/LoadingSpinner';

const Charts = () => {
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [locationData, setLocationData] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(false);

  useEffect(() => {
    const fetchInitial = async () => {
      try {
        const [locRes, statsRes] = await Promise.all([
          weatherService.getLocations(),
          weatherService.getStatistics(),
        ]);
        const locs = locRes.data || [];
        setLocations(locs);
        setStats(statsRes.data);
        if (locs.length > 0) {
          setSelectedLocation(locs[0]._id);
        }
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetchInitial();
  }, []);

  useEffect(() => {
    if (!selectedLocation) return;
    const fetchData = async () => {
      setChartLoading(true);
      try {
        const res = await weatherService.getByLocation(selectedLocation, { limit: 90 });
        setLocationData(res.data?.sort((a, b) => new Date(a.date) - new Date(b.date)) || []);
      } catch (e) { console.error(e); }
      finally { setChartLoading(false); }
    };
    fetchData();
  }, [selectedLocation]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading chart data..." />
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-8">
        <h1 className="section-title">📊 Weather Charts</h1>
        <p className="section-subtitle">Interactive visualizations of Sri Lanka's climate data</p>
      </div>

      {/* Location selector */}
      <div className="card mb-6">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Select Location:
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="input-field flex-1 max-w-xs"
            id="chart-location-select"
          >
            {locations.map((l) => (
              <option key={l._id} value={l._id}>{l._id} ({l.district})</option>
            ))}
          </select>
          {selectedLocation && (
            <div className="badge-blue">
              {locations.find((l) => l._id === selectedLocation)?.count?.toLocaleString()} records
            </div>
          )}
        </div>
      </div>

      {chartLoading ? (
        <div className="flex justify-center py-16"><LoadingSpinner size="md" /></div>
      ) : locationData.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <p className="text-5xl mb-4">📊</p>
          <p className="font-medium">No data for this location yet</p>
          <p className="text-sm mt-2">Upload JSON data via the Admin Portal</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Top charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TemperatureChart data={locationData} />
            <RainfallChart data={locationData} />
          </div>

          {/* Humidity */}
          <HumidityChart data={locationData} />

          {/* Monthly + Compare */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {stats?.monthly && <MonthlyAvgChart data={stats.monthly} />}
            {locations.length > 1 && <LocationCompareChart locations={locations} />}
          </div>
        </div>
      )}
    </div>
  );
};

export default Charts;
