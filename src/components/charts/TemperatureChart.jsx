import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { format } from 'date-fns';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-3 shadow-card text-sm">
      <p className="text-slate-400 mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value?.toFixed(1)}°C
        </p>
      ))}
    </div>
  );
};

const TemperatureChart = ({ data = [] }) => {
  const chartData = data.map((d) => ({
    date: format(new Date(d.date), 'MMM dd'),
    temperature: d.temperature,
    location: d.location,
  }));

  return (
    <div className="card">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        🌡 Temperature Trend
      </h3>
      <div className="chart-container h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 11 }} />
            <YAxis stroke="#64748b" tick={{ fontSize: 11 }} unit="°C" />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <ReferenceLine y={30} stroke="#ef4444" strokeDasharray="5 5" label={{ value: '30°C', fill: '#ef4444', fontSize: 11 }} />
            <Line
              type="monotone"
              dataKey="temperature"
              name="Temperature"
              stroke="#f59e0b"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 6, fill: '#f59e0b' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TemperatureChart;
