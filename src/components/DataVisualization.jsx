import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import PlotlyChart from './PlotlyChart';

const tsData = [
  { month: 'Jan', revenue: 120, volume: 420 },
  { month: 'Feb', revenue: 132, volume: 510 },
  { month: 'Mar', revenue: 128, volume: 480 },
  { month: 'Apr', revenue: 145, volume: 620 },
  { month: 'May', revenue: 158, volume: 700 },
  { month: 'Jun', revenue: 164, volume: 660 },
];

const pieData = [
  { name: 'Cloud BI', value: 40 },
  { name: 'ML Pipelines', value: 25 },
  { name: 'Geospatial', value: 20 },
  { name: '3D Analytics', value: 15 },
];
const COLORS = ['#0f213d', '#2563eb', '#10b981', '#f59e0b'];

export default function DataVisualization() {
  return (
    <div>
      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Time Series Line Chart (Monthly Trend)</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <LineChart data={tsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Bar Chart (Volume Analysis)</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={tsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="volume" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Pie Chart (Analytics Workload)</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Box Plot & Distribution (Plotly)</h3>
          <PlotlyChart
            data={[
              { y: [58, 63, 71, 77, 80, 84, 89, 90, 92, 95, 97], type: 'box', name: 'Final Scores', marker: { color: '#2563eb' } },
              { y: [55, 60, 68, 76, 81, 84, 86, 88, 90, 91, 95], type: 'box', name: 'Midterm Scores', marker: { color: '#0f213d' } },
            ]}
            layout={{ margin: { t: 10, r: 10, b: 30, l: 40 } }}
            style={{ width: '100%', height: '240px' }}
          />
        </div>

        <div className="card">
          <h3 className="card-title">Interactive 3D Scatter Plot (Plotly)</h3>
          <PlotlyChart
            data={[
              {
                x: [2.5, 4.0, 5.5, 6.5, 7.2, 8.0, 9.0],
                y: [65, 78, 85, 92, 90, 96, 98],
                z: [58, 71, 80, 89, 90, 95, 97],
                mode: 'markers',
                type: 'scatter3d',
                marker: { size: 7, color: [58, 71, 80, 89, 90, 95, 97], colorscale: 'Viridis' },
              },
            ]}
            layout={{ margin: { t: 10, r: 10, b: 10, l: 10 }, scene: { xaxis: { title: 'Hours' }, yaxis: { title: 'Attendance' }, zaxis: { title: 'Score' } } }}
            style={{ width: '100%', height: '270px' }}
          />
        </div>

        <div className="card">
          <h3 className="card-title">Geospatial Map (Global Tech Hubs)</h3>
          <PlotlyChart
            data={[
              {
                type: 'scattergeo',
                mode: 'markers+text',
                lat: [12.97, 37.77, 51.5, 35.68, 1.35],
                lon: [77.59, -122.41, -0.12, 139.76, 103.82],
                text: ['Bengaluru', 'San Francisco', 'London', 'Tokyo', 'Singapore'],
                textposition: 'top center',
                marker: { size: 12, color: '#2563eb' },
              },
            ]}
            layout={{ geo: { projection: { type: 'natural earth' }, showland: true, landcolor: '#e2e8f0' }, margin: { t: 10, r: 10, b: 10, l: 10 } }}
            style={{ width: '100%', height: '270px' }}
          />
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Enterprise BI Reporting: Tableau & Power BI Style</h3>
        <div className="grid-3">
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Tableau Visual Analytics</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>Interactive storyboards, drill-down filters, and executive KPI cards.</p>
          </div>
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Power BI Dashboards</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>DAX measures, Power Query transformations, and live SQL/CSV connectors.</p>
          </div>
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Plotly & WebGL</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>Browser-native 3D, heatmaps, and big-data scatter rendering.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
