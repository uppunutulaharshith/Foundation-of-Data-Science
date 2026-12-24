import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import PlotlyChart from './PlotlyChart';
import { MOVIES_DATA, ETHICS_CASE_STUDY } from '../data/syllabusData';

export function Module6() {
  const fitCurve = [
    { complexity: '1 (Underfit)', trainErr: 28, valErr: 30 },
    { complexity: '3', trainErr: 14, valErr: 16 },
    { complexity: '5 (Optimal)', trainErr: 6, valErr: 8 },
    { complexity: '8', trainErr: 3, valErr: 15 },
    { complexity: '12 (Overfit)', trainErr: 1, valErr: 26 },
  ];

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE VI</span>
        <h2 className="card-title">Model Evaluation (Sample Demonstration Data)</h2>
        <p className="card-desc">
          Train/Validation/Test splits, Cross-Validation, Overfitting vs Underfitting, Confusion Matrix, and Regression/Classification/Clustering metrics.
        </p>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Accuracy</div><div className="kpi-value">92.5%</div><div className="kpi-sub">Sample Demo</div></div>
        <div className="kpi-card"><div className="kpi-label">Precision</div><div className="kpi-value">90.0%</div><div className="kpi-sub">TP / (TP + FP)</div></div>
        <div className="kpi-card"><div className="kpi-label">Recall</div><div className="kpi-value">94.7%</div><div className="kpi-sub">TP / (TP + FN)</div></div>
        <div className="kpi-card"><div className="kpi-label">F1 Score</div><div className="kpi-value">92.3%</div><div className="kpi-sub">Harmonic Mean</div></div>
        <div className="kpi-card"><div className="kpi-label">Mean Squared Error</div><div className="kpi-value">14.2</div><div className="kpi-sub">Regression Metric</div></div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Confusion Matrix (Sample Binary Classifier)</h3>
          <div className="table-wrap" style={{ marginTop: 12 }}>
            <table>
              <thead>
                <tr><th>Actual \ Predicted</th><th>Predicted: Pass (1)</th><th>Predicted: Fail (0)</th></tr>
              </thead>
              <tbody>
                <tr><td style={{ fontWeight: 700 }}>Actual: Pass (1)</td><td style={{ background: '#dcfce7', fontWeight: 700 }}>TP = 54</td><td style={{ background: '#fee2e2' }}>FN = 3</td></tr>
                <tr><td style={{ fontWeight: 700 }}>Actual: Fail (0)</td><td style={{ background: '#fee2e2' }}>FP = 6</td><td style={{ background: '#dcfce7', fontWeight: 700 }}>TN = 57</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Overfitting vs Underfitting Curve</h3>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={fitCurve}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="complexity" tick={{ fontSize: 11 }} />
                <YAxis unit="%" />
                <Tooltip />
                <Line type="monotone" dataKey="trainErr" name="Training Error" stroke="#2563eb" strokeWidth={2.5} />
                <Line type="monotone" dataKey="valErr" name="Validation Error" stroke="#f43f5e" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Module7() {
  const [selectedId, setSelectedId] = useState(MOVIES_DATA[0].id);

  const selectedMovie = MOVIES_DATA.find((m) => m.id === Number(selectedId)) || MOVIES_DATA[0];

  const recommendations = useMemo(() => {
    return MOVIES_DATA.filter((m) => m.id !== selectedMovie.id)
      .map((m) => {
        const overlap = m.tags.filter((t) => selectedMovie.tags.includes(t)).length;
        const score = Math.min(99, Math.round((overlap / Math.max(selectedMovie.tags.length, 1)) * 100 + m.rating * 2));
        return { ...m, similarity: score };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 4);
  }, [selectedMovie]);

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE VII</span>
        <h2 className="card-title">Recommendation Systems</h2>
        <p className="card-desc">
          Collaborative Filtering, Content-Based Filtering, Hybrid Systems, Evaluation (Precision@K, RMSE), and Real-World Applications (Netflix, Amazon, Spotify).
        </p>
      </div>

      <div className="card">
        <h3 className="card-title">Interactive Movie Recommendation Demo (Content-Based + Rating)</h3>
        <p className="card-desc">Select a movie below to compute tag/genre similarity and display top recommendations.</p>

        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 600, fontSize: '0.9rem', marginRight: 10 }}>Choose a Movie:</label>
          <select value={selectedId} onChange={(e) => setSelectedId(Number(e.target.value))}>
            {MOVIES_DATA.map((m) => (
              <option key={m.id} value={m.id}>{m.title} ({m.genre} • ★ {m.rating})</option>
            ))}
          </select>
        </div>

        <div className="grid-2">
          {recommendations.map((rec) => (
            <div key={rec.id} style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 14, background: '#f8fafc' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ color: '#0a1628', fontSize: '1rem' }}>{rec.title} ({rec.year})</h4>
                <span className="badge">{rec.similarity}% Match</span>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: 4 }}>
                {rec.genre} • Rating: ★ {rec.rating}
              </p>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 6 }}>
                Tags: {rec.tags.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Module8() {
  const tsData = [
    { month: 'Jan', price: 120, volume: 420 },
    { month: 'Feb', price: 132, volume: 510 },
    { month: 'Mar', price: 128, volume: 480 },
    { month: 'Apr', price: 145, volume: 620 },
    { month: 'May', price: 158, volume: 700 },
    { month: 'Jun', price: 164, volume: 660 },
  ];

  const pieData = [
    { name: 'Bar/Line', value: 40 },
    { name: 'Scatter/Heatmap', value: 25 },
    { name: 'Geospatial Maps', value: 20 },
    { name: 'Pie/Donut', value: 15 },
  ];
  const COLORS = ['#0f213d', '#2563eb', '#10b981', '#f59e0b'];

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE VIII</span>
        <h2 className="card-title">Data Visualization</h2>
        <p className="card-desc">
          Matplotlib, Seaborn, Interactive Visualization, EDA, Geospatial Maps, Time Series, Return Analysis, and Volume Analysis.
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Time Series & Return Analysis</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <LineChart data={tsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="price" name="Index Value" stroke="#2563eb" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Volume Analysis (Monthly)</h3>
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
          <h3 className="card-title">Visualization Usage Share (Pie Chart)</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Geospatial Visualization (Global Tech Hubs)</h3>
          <PlotlyChart
            data={[
              {
                type: 'scattergeo',
                mode: 'markers+text',
                lat: [12.97, 37.77, 51.5, 35.68, 1.35],
                lon: [77.59, -122.41, -0.12, 139.76, 103.82],
                text: ['Bengaluru', 'San Francisco', 'London', 'Tokyo', 'Singapore'],
                textposition: 'top center',
                marker: { size: [14, 16, 13, 14, 12], color: '#2563eb' },
              },
            ]}
            layout={{
              geo: { projection: { type: 'natural earth' }, showland: true, landcolor: '#e2e8f0' },
              margin: { t: 10, r: 10, b: 10, l: 10 },
            }}
            style={{ width: '100%', height: '250px' }}
          />
        </div>
      </div>
    </div>
  );
}

export function Module9() {
  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE IX</span>
        <h2 className="card-title">Advanced Data Visualization Techniques</h2>
        <p className="card-desc">
          3D Plotting, Complex Subplots, Facet Grids, Hierarchical Clustering Heatmaps, Plotly Dashboards, Big Data Visualization, Tableau & Power BI.
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Interactive 3D Scatter Plot (Plotly)</h3>
          <p className="card-desc">Drag to rotate, scroll to zoom: Study Hours × Attendance × Final Score.</p>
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
            layout={{
              margin: { t: 10, r: 10, b: 10, l: 10 },
              scene: { xaxis: { title: 'Hours' }, yaxis: { title: 'Attendance' }, zaxis: { title: 'Score' } },
            }}
            style={{ width: '100%', height: '310px' }}
          />
        </div>

        <div className="card">
          <h3 className="card-title">Hierarchical Clustering Heatmap</h3>
          <p className="card-desc">Visualizing feature similarity clusters across student cohorts.</p>
          <PlotlyChart
            data={[
              {
                z: [
                  [0.9, 0.85, 0.2, 0.15],
                  [0.88, 0.92, 0.25, 0.18],
                  [0.22, 0.19, 0.91, 0.87],
                  [0.16, 0.21, 0.86, 0.94],
                ],
                x: ['Math', 'CS', 'Design', 'Writing'],
                y: ['Cohort A', 'Cohort B', 'Cohort C', 'Cohort D'],
                type: 'heatmap',
                colorscale: 'YlGnBu',
              },
            ]}
            layout={{ margin: { t: 20, r: 20, b: 40, l: 80 } }}
            style={{ width: '100%', height: '310px' }}
          />
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Enterprise BI & Big Data Tools</h3>
        <div className="grid-3">
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Tableau</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>Drag-and-drop visual analytics, storyboards, and enterprise dashboards.</p>
          </div>
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Power BI</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>Microsoft BI suite with DAX formulas, Power Query, and live SQL connectors.</p>
          </div>
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Big Data Viz</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>Datashader, Spark + Plotly, and WebGL for rendering millions of points.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Module10() {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE X</span>
        <h2 className="card-title">Ethics and Data Science</h2>
        <p className="card-desc">
          Responsible Data Science, Data Ownership, The Five Cs, Ethics & Security Training, Guiding Principles, Regulations (GDPR/CCPA), and Future of Data Science.
        </p>
      </div>

      <div className="card">
        <h3 className="card-title">The Five Cs of Data Ethics</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
          {['1. Consent', '2. Clarity', '3. Consistency', '4. Control & Transparency', '5. Consequences'].map((c) => (
            <div key={c} className="badge" style={{ fontSize: '0.84rem', padding: '8px 14px' }}>{c}</div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Interactive Ethics Case Study: {ETHICS_CASE_STUDY.title}</h3>
        <p style={{ fontSize: '0.9rem', color: '#334155', marginBottom: 16 }}>{ETHICS_CASE_STUDY.scenario}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {ETHICS_CASE_STUDY.options.map((opt) => {
            const isChosen = selectedOption === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setSelectedOption(opt.id)}
                style={{
                  textAlign: 'left',
                  padding: '12px 16px',
                  borderRadius: 10,
                  border: isChosen ? `2px solid ?{opt.isResponsible ? '#10b981' : '#f43f5e'}` : '1px solid #cbd5e1',
                  background: isChosen ? (opt.isResponsible ? '#ecfdf5' : '#fff1f2') : '#fff',
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                Option {opt.id}: {opt.label}
              </button>
            );
          })}
        </div>

        {selectedOption && (
          <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <strong>Analysis: </strong>
            {ETHICS_CASE_STUDY.options.find((o) => o.id === selectedOption)?.explanation}
          </div>
        )}
      </div>
    </div>
  );
}
