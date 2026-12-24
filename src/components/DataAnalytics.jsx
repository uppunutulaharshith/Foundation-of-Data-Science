import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ScatterChart,
  Scatter,
} from 'recharts';
import { getColumns, computeDescriptiveStats, runLinearRegression } from '../utils/dsEngine';

export default function DataAnalytics({ dataset }) {
  const { numeric } = useMemo(() => getColumns(dataset), [dataset]);
  const [selectedCol, setSelectedCol] = useState('');
  const activeCol = selectedCol || numeric[numeric.length - 1] || '';
  const xCol = numeric[0] || '';

  const stats = useMemo(() => computeDescriptiveStats(dataset, activeCol), [dataset, activeCol]);
  const reg = useMemo(() => (xCol && activeCol ? runLinearRegression(dataset, xCol, activeCol) : { r2: 0, slope: 0, intercept: 0 }), [dataset, xCol, activeCol]);

  const scatterPts = useMemo(() => {
    if (!xCol || !activeCol) return [];
    return dataset
      .filter((r) => typeof r[xCol] === 'number' && typeof r[activeCol] === 'number')
      .map((r) => ({ x: r[xCol], y: r[activeCol] }));
  }, [dataset, xCol, activeCol]);

  const freqData = useMemo(() => {
    const vals = dataset.map((r) => r[activeCol]).filter((v) => typeof v === 'number' && !Number.isNaN(v));
    if (!vals.length) return [];
    const min = Math.min(...vals), max = Math.max(...vals);
    const step = Math.max(1, (max - min) / 5);
    const bins = Array.from({ length: 5 }, (_, i) => ({
      bin: `?{Math.round(min + i * step)}–?{Math.round(min + (i + 1) * step)}`,
      count: 0,
    }));
    vals.forEach((v) => bins[Math.min(4, Math.floor((v - min) / step))].count += 1);
    return bins;
  }, [dataset, activeCol]);

  return (
    <div>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 className="card-title" style={{ marginBottom: 2 }}>Exploratory & Statistical Data Analytics</h2>
          <p className="card-desc" style={{ marginBottom: 0 }}>Mean, Median, Mode, Variance, Std Dev, Frequency Distribution & 4-Pillar Analytics.</p>
        </div>
        <select value={activeCol} onChange={(e) => setSelectedCol(e.target.value)}>
          {numeric.map((c) => <option key={c} value={c}>Analyze Feature: {c}</option>)}
        </select>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Mean</div><div className="kpi-value">{stats.mean}</div></div>
        <div className="kpi-card"><div className="kpi-label">Median</div><div className="kpi-value">{stats.median}</div></div>
        <div className="kpi-card"><div className="kpi-label">Mode</div><div className="kpi-value">{stats.mode}</div></div>
        <div className="kpi-card"><div className="kpi-label">Variance</div><div className="kpi-value">{stats.variance}</div></div>
        <div className="kpi-card"><div className="kpi-label">Std Deviation</div><div className="kpi-value">{stats.std}</div></div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Frequency Distribution ({activeCol})</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={freqData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="bin" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f213d" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Correlation & Predictive Trend ({xCol} vs {activeCol})</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" name={xCol} />
                <YAxis type="number" dataKey="y" name={activeCol} />
                <Tooltip />
                <Scatter name="Records" data={scatterPts} fill="#2563eb" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Descriptive</div><p style={{ fontSize: '0.84rem', marginTop: 6 }}>Average {activeCol} is <strong>{stats.mean}</strong> (range {stats.min}–{stats.max}).</p></div>
        <div className="kpi-card"><div className="kpi-label">Diagnostic</div><p style={{ fontSize: '0.84rem', marginTop: 6 }}>Spread (Std Dev = <strong>{stats.std}</strong>) highlights variance across records.</p></div>
        <div className="kpi-card"><div className="kpi-label">Predictive</div><p style={{ fontSize: '0.84rem', marginTop: 6 }}>Linear model R² = <strong>{(reg.r2 * 100).toFixed(1)}%</strong> using {xCol}.</p></div>
        <div className="kpi-card"><div className="kpi-label">Prescriptive</div><p style={{ fontSize: '0.84rem', marginTop: 6 }}>Optimize {xCol} to lift {activeCol} by <strong>{reg.slope}</strong> per unit.</p></div>
      </div>
    </div>
  );
}
