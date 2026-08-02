import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Legend, Tooltip,
} from 'recharts';

const COLORS = ['#3b82f6','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#f97316','#ec4899','#84cc16','#14b8a6'];

/**
 * LocationCompareChart — Radar chart comparing weather metrics across locations
 */
const LocationCompareChart = ({ locations = [] }) => {
  if (!locations.length) {
    return (
      <div className="card flex items-center justify-center h-72">
        <p className="text-slate-400 text-sm">No location data available</p>
      </div>
    );
  }

  // Normalize metrics for radar (0-100 scale)
  const metrics = ['avgTemperature', 'avgHumidity', 'avgRainfall', 'avgWindSpeed'];
  const metricLabels = { avgTemperature: 'Temperature', avgHumidity: 'Humidity', avgRainfall: 'Rainfall', avgWindSpeed: 'Wind' };

  // Get max values for normalization
  const maxVals = {};
  metrics.forEach((m) => {
    maxVals[m] = Math.max(...locations.map((l) => l[m] || 0), 1);
  });

  // Build radar data
  const radarData = metrics.map((metric) => {
    const entry = { metric: metricLabels[metric] };
    locations.slice(0, 6).forEach((loc) => {
      entry[loc._id] = parseFloat(((loc[metric] || 0) / maxVals[metric] * 100).toFixed(1));
    });
    return entry;
  });

  return (
    <div className="card">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        📊 Location Comparison
      </h3>
      <div className="chart-container h-72">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
            <Tooltip
              contentStyle={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '12px',
                fontSize: '13px',
              }}
            />
            <Legend />
            {locations.slice(0, 6).map((loc, i) => (
              <Radar
                key={loc._id}
                name={loc._id}
                dataKey={loc._id}
                stroke={COLORS[i]}
                fill={COLORS[i]}
                fillOpacity={0.1}
                strokeWidth={2}
              />
            ))}
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LocationCompareChart;
