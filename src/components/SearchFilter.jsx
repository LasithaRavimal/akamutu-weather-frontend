import { useState, useEffect } from 'react';

/**
 * SearchFilter — Search and filter controls for weather data
 */
const SearchFilter = ({ onFilterChange, showDateFilter = true, showRangeFilters = true }) => {
  const [filters, setFilters] = useState({
    location: '',
    district: '',
    province: '',
    startDate: '',
    endDate: '',
    minTemp: '',
    maxTemp: '',
    minRainfall: '',
    maxRainfall: '',
    minHumidity: '',
    maxHumidity: '',
  });

  const [expanded, setExpanded] = useState(false);

  // Debounce filter changes
  useEffect(() => {
    const timeout = setTimeout(() => {
      // Remove empty fields before sending
      const active = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '')
      );
      onFilterChange(active);
    }, 400);
    return () => clearTimeout(timeout);
  }, [filters]);

  const handleChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const clearFilters = () => {
    setFilters({
      location: '', district: '', province: '', startDate: '', endDate: '',
      minTemp: '', maxTemp: '', minRainfall: '', maxRainfall: '',
      minHumidity: '', maxHumidity: '',
    });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== '');

  return (
    <div className="card mb-6">
      {/* Main search row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          name="location"
          value={filters.location}
          onChange={handleChange}
          placeholder="🔍 Search by location..."
          className="input-field flex-1"
          id="search-location"
        />
        <input
          type="text"
          name="district"
          value={filters.district}
          onChange={handleChange}
          placeholder="District..."
          className="input-field sm:w-40"
          id="search-district"
        />
        <input
          type="text"
          name="province"
          value={filters.province}
          onChange={handleChange}
          placeholder="Province..."
          className="input-field sm:w-44"
          id="search-province"
        />
        <button
          onClick={() => setExpanded((p) => !p)}
          className={`btn-secondary flex items-center gap-2 whitespace-nowrap ${expanded ? 'bg-primary-600/20 border-primary-500' : ''}`}
        >
          <span>⚙</span> Filters {hasActiveFilters && <span className="badge-blue">Active</span>}
        </button>
        {hasActiveFilters && (
          <button onClick={clearFilters} className="btn-danger py-2">
            Clear
          </button>
        )}
      </div>

      {/* Expanded filters */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-dark-border animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {showDateFilter && (
              <>
                <div>
                  <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">Start Date</label>
                  <input type="date" name="startDate" value={filters.startDate} onChange={handleChange} className="input-field" id="filter-start-date" />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">End Date</label>
                  <input type="date" name="endDate" value={filters.endDate} onChange={handleChange} className="input-field" id="filter-end-date" />
                </div>
              </>
            )}
            {showRangeFilters && (
              <>
                <div>
                  <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">Temperature Range (°C)</label>
                  <div className="flex gap-2">
                    <input type="number" name="minTemp" value={filters.minTemp} onChange={handleChange} placeholder="Min" className="input-field" id="filter-min-temp" />
                    <input type="number" name="maxTemp" value={filters.maxTemp} onChange={handleChange} placeholder="Max" className="input-field" id="filter-max-temp" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">Rainfall (mm)</label>
                  <div className="flex gap-2">
                    <input type="number" name="minRainfall" value={filters.minRainfall} onChange={handleChange} placeholder="Min" className="input-field" id="filter-min-rainfall" />
                    <input type="number" name="maxRainfall" value={filters.maxRainfall} onChange={handleChange} placeholder="Max" className="input-field" id="filter-max-rainfall" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">Humidity (%)</label>
                  <div className="flex gap-2">
                    <input type="number" name="minHumidity" value={filters.minHumidity} onChange={handleChange} placeholder="Min" className="input-field" id="filter-min-humidity" />
                    <input type="number" name="maxHumidity" value={filters.maxHumidity} onChange={handleChange} placeholder="Max" className="input-field" id="filter-max-humidity" />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
