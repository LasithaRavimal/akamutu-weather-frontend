import { format } from 'date-fns';

/**
 * WeatherCard — Displays weather summary for a single location
 */
const WeatherCard = ({ data, onClick }) => {
  const { _id: location, district, province, avgTemperature, avgHumidity, avgRainfall, count, latestDate } = data;

  const getTempColor = (temp) => {
    if (temp >= 34) return 'text-red-400';
    if (temp >= 28) return 'text-orange-400';
    if (temp >= 22) return 'text-yellow-400';
    return 'text-blue-400';
  };

  const getTempIcon = (temp) => {
    if (temp >= 34) return '🔥';
    if (temp >= 28) return '☀️';
    if (temp >= 22) return '⛅';
    return '🌤';
  };

  return (
    <div
      onClick={onClick}
      className="card cursor-pointer hover:-translate-y-2 group transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-500 transition-colors">
            {location}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{district} · {province}</p>
        </div>
        <span className="text-3xl">{getTempIcon(avgTemperature)}</span>
      </div>

      {/* Temperature */}
      <div className={`text-4xl font-black mb-4 ${getTempColor(avgTemperature)}`}>
        {avgTemperature?.toFixed(1)}°<span className="text-2xl">C</span>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-blue-500/10 dark:bg-blue-500/10 rounded-xl p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">Humidity</p>
          <p className="font-bold text-blue-400 text-lg">{avgHumidity?.toFixed(0)}%</p>
        </div>
        <div className="bg-cyan-500/10 rounded-xl p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">Rainfall</p>
          <p className="font-bold text-cyan-400 text-lg">{avgRainfall?.toFixed(1)}mm</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-dark-border">
        <span className="text-xs text-slate-400">{count?.toLocaleString()} records</span>
        {latestDate && (
          <span className="text-xs text-slate-400">
            Updated {format(new Date(latestDate), 'MMM dd, yyyy')}
          </span>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
