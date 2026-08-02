import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer,
} from 'recharts';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const MonthlyAvgChart = ({ data = [] }) => {
  const chartData = data.map((d) => ({
    month: `${MONTHS[(d._id?.month || 1) - 1]} ${d._id?.year || ''}`,
    temperature: parseFloat(d.avgTemperature?.toFixed(1) || 0),
    rainfall: parseFloat(d.avgRainfall?.toFixed(1) || 0),
    humidity: parseFloat(d.avgHumidity?.toFixed(1) || 0),
  }));

  return (
    <div className="card">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        📅 Monthly Averages
      </h3>
      <div className="chart-container h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="left" stroke="#64748b" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" stroke="#64748b" tick={{ fontSize: 11 }} unit="mm" />
            <Tooltip
              contentStyle={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '12px',
                fontSize: '13px',
              }}
              labelStyle={{ color: '#94a3b8' }}
            />
            <Legend />
            <Bar yAxisId="right" dataKey="rainfall" name="Avg Rainfall (mm)" fill="#38bdf8" opacity={0.7} radius={[4, 4, 0, 0]} />
            <Line yAxisId="left" type="monotone" dataKey="temperature" name="Avg Temp (°C)" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line yAxisId="left" type="monotone" dataKey="humidity" name="Avg Humidity (%)" stroke="#34d399" strokeWidth={2} strokeDasharray="5 5" dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MonthlyAvgChart;
