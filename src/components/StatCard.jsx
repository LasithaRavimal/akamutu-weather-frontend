/**
 * StatCard — Dashboard statistic card with icon and animated value
 */
const StatCard = ({ icon, label, value, unit = '', color = 'blue', trend }) => {
  const colorMap = {
    blue: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    cyan: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20',
    orange: 'bg-orange-500/15 text-orange-400 border-orange-500/20',
    purple: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
    red: 'bg-red-500/15 text-red-400 border-red-500/20',
  };

  return (
    <div className="stat-card animate-fade-in">
      <div className={`stat-icon border ${colorMap[color]}`}>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium truncate">{label}</p>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-2xl font-bold text-slate-900 dark:text-white animate-count">
            {value !== undefined && value !== null ? value.toLocaleString() : '—'}
          </span>
          {unit && <span className="text-slate-500 dark:text-slate-400 text-sm">{unit}</span>}
        </div>
        {trend !== undefined && (
          <p className={`text-xs mt-1 ${trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% from last month
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
