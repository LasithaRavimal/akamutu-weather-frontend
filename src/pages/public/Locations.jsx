import { useEffect, useState } from 'react';
import { weatherService } from '../../services/weatherService';
import WeatherCard from '../../components/WeatherCard';
import LoadingSpinner from '../../components/LoadingSpinner';

const Locations = () => {
  const [locations, setLocations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await weatherService.getLocations();
        setLocations(res.data || []);
        setFiltered(res.data || []);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetchLocations();
  }, []);

  useEffect(() => {
    let result = locations;
    if (search) {
      result = result.filter((l) =>
        l._id?.toLowerCase().includes(search.toLowerCase()) ||
        l.district?.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (selectedProvince) {
      result = result.filter((l) => l.province === selectedProvince);
    }
    setFiltered(result);
  }, [search, selectedProvince, locations]);

  const provinces = [...new Set(locations.map((l) => l.province).filter(Boolean))].sort();

  return (
    <div className="page-container animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="section-title">📍 Sri Lankan Locations</h1>
        <p className="section-subtitle">Explore weather data from cities across Sri Lanka</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search location or district..."
          className="input-field flex-1"
          id="location-search"
        />
        <select
          value={selectedProvince}
          onChange={(e) => setSelectedProvince(e.target.value)}
          className="input-field sm:w-56"
          id="province-filter"
        >
          <option value="">All Provinces</option>
          {provinces.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        {(search || selectedProvince) && (
          <button onClick={() => { setSearch(''); setSelectedProvince(''); }} className="btn-secondary">
            Clear
          </button>
        )}
      </div>

      {/* Results count */}
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        Showing {filtered.length} of {locations.length} locations
      </p>

      {loading ? (
        <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <p className="text-5xl mb-4">🌏</p>
          <p className="font-medium text-lg">No locations found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((loc) => (
            <WeatherCard key={loc._id} data={loc} onClick={() => {}} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Locations;
