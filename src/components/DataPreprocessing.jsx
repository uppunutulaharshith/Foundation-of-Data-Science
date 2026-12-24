import React, { useMemo, useState } from 'react';
import { Sparkles, Trash2, Scale, Binary } from 'lucide-react';
import { getAutoSummary, getColumns } from '../utils/autoEngine';

export default function DataPreprocessing({ dataset, setDataset }) {
  const [log, setLog] = useState([]);
  const summary = useMemo(() => getAutoSummary(dataset), [dataset]);
  const { numeric } = useMemo(() => getColumns(dataset), [dataset]);

  const handleImpute = () => {
    const means = {};
    numeric.forEach((col) => {
      const vals = dataset.map((r) => r[col]).filter((v) => typeof v === 'number' && !Number.isNaN(v));
      means[col] = vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : 0;
    });
    setDataset(
      dataset.map((r) => {
        const copy = { ...r };
        numeric.forEach((c) => { if (copy[c] == null || Number.isNaN(copy[c])) copy[c] = means[c]; });
        return copy;
      })
    );
    setLog((l) => [`Imputed ?{summary.missingValues} missing value(s) using column mean.`, ...l]);
  };

  const handleDedupe = () => {
    const seen = new Set();
    const unique = dataset.filter((r) => {
      const k = JSON.stringify(r);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    setDataset(unique);
    setLog((l) => [`Removed ?{dataset.length - unique.length} duplicate automobile record(s).`, ...l]);
  };

  const handleNormalize = () => {
    const mins = {}, maxs = {};
    numeric.forEach((c) => {
      const vals = dataset.map((r) => r[c]).filter((v) => typeof v === 'number');
      mins[c] = Math.min(...vals);
      maxs[c] = Math.max(...vals);
    });
    setDataset(
      dataset.map((r) => {
        const copy = { ...r };
        numeric.forEach((c) => {
          const rng = maxs[c] - mins[c];
          if (typeof copy[c] === 'number') copy[c] = rng === 0 ? 0 : +((copy[c] - mins[c]) / rng).toFixed(3);
        });
        return copy;
      })
    );
    setLog((l) => ['Applied Min-Max Normalization [0, 1] to numerical automobile features.', ...l]);
  };

  return (
    <div>
      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Missing Values</div><div className="kpi-value" style={{ color: summary.missingValues > 0 ? '#f43f5e' : '#10b981' }}>{summary.missingValues}</div><div className="kpi-sub">Nulls Detected</div></div>
        <div className="kpi-card"><div className="kpi-label">Duplicate Records</div><div className="kpi-value" style={{ color: summary.duplicates > 0 ? '#f59e0b' : '#10b981' }}>{summary.duplicates}</div><div className="kpi-sub">Exact Matches</div></div>
        <div className="kpi-card"><div className="kpi-label">Total Cleanable Rows</div><div className="kpi-value">{summary.totalCars}</div><div className="kpi-sub">Active Dataset</div></div>
      </div>

      <div className="card">
        <h2 className="card-title">Automobile Data Cleaning & Feature Scaling</h2>
        <p className="card-desc">Execute real Pandas & NumPy-style preprocessing operations on the active automobile dataset.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          <button className="btn btn-accent" onClick={handleImpute}><Sparkles size={15} /> Handle Missing Values (Mean)</button>
          <button className="btn btn-primary" onClick={handleDedupe}><Trash2 size={15} /> Remove Duplicates</button>
          <button className="btn btn-outline" onClick={handleNormalize}><Scale size={15} /> Normalize Numerical Features</button>
        </div>

        {log.length > 0 && (
          <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 10, padding: 12 }}>
            <strong style={{ color: '#065f46' }}>Preprocessing Log:</strong>
            <ul style={{ marginLeft: 18, marginTop: 6, fontSize: '0.85rem', color: '#065f46' }}>
              {log.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        )}
      </div>

      <div className="card">
        <h3 className="card-title"><Binary size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Categorical Encoding Preview (One-Hot / Label Encoding)</h3>
        <p className="card-desc">Converting <code>Fuel_Type</code> & <code>Transmission</code> into machine-readable numerical vectors.</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Fuel_Type</th><th>Encoded_Petrol</th><th>Encoded_Diesel</th><th>Encoded_Hybrid</th><th>Encoded_Electric</th></tr></thead>
            <tbody>
              <tr><td>Petrol</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
              <tr><td>Diesel</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
              <tr><td>Hybrid</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
              <tr><td>Electric</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
