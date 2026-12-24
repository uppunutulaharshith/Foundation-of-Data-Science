import React, { useState } from 'react';
import PlotlyChart from './PlotlyChart';

export default function FeatureEngineering() {
  const [method, setMethod] = useState('PCA');

  const projections = {
    PCA: {
      desc: 'Principal Component Analysis (PCA) compresses Engine CC, Horsepower, Mileage, Age & KM Driven into 2 orthogonal components.',
      x1: [2.2, 2.6, 1.9, 2.9, 2.4], y1: [1.1, 1.4, 0.8, 1.6, 1.2],
      x2: [-1.7, -2.1, -1.4, -2.3, -1.8], y2: [-0.8, -1.2, -0.6, -1.0, -0.9],
    },
    LDA: {
      desc: 'Linear Discriminant Analysis (LDA) maximizes separation between Economy, Mid-Range, and Luxury vehicles.',
      x1: [3.1, 3.3, 2.8, 3.5, 3.0], y1: [0.6, 0.8, 0.4, 0.7, 0.5],
      x2: [-2.7, -3.0, -2.5, -2.9, -2.8], y2: [-0.5, -0.7, -0.3, -0.6, -0.4],
    },
    't-SNE': {
      desc: 't-SNE preserves local vehicle similarity neighborhoods for non-linear 2D cluster visualization.',
      x1: [11, 13, 10, 14, 12], y1: [7, 9, 6, 10, 8],
      x2: [-10, -12, -9, -13, -11], y2: [-6, -8, -5, -9, -7],
    },
    SVD: {
      desc: 'Singular Value Decomposition (SVD) factorizes the automobile feature matrix into latent components.',
      x1: [1.6, 1.9, 1.4, 2.1, 1.7], y1: [0.9, 1.1, 0.7, 1.2, 0.8],
      x2: [-1.5, -1.8, -1.3, -2.0, -1.6], y2: [-0.7, -0.9, -0.5, -1.0, -0.6],
    },
  };

  const cur = projections[method];

  return (
    <div>
      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <h3 className="card-title">Feature Selection</h3>
          <p style={{ fontSize: '0.84rem', color: '#475569' }}>Retains high-impact predictors (<code>Horsepower</code>, <code>Year</code>, <code>Mileage_kmpl</code>) and drops redundant IDs.</p>
        </div>
        <div className="card" style={{ marginBottom: 0 }}>
          <h3 className="card-title">Feature Transformation</h3>
          <p style={{ fontSize: '0.84rem', color: '#475569' }}>Derives <code>Vehicle_Age = 2025 - Year</code> and applies log-scaling to skewed <code>Price_USD</code>.</p>
        </div>
        <div className="card" style={{ marginBottom: 0 }}>
          <h3 className="card-title">Interaction Features</h3>
          <p style={{ fontSize: '0.84rem', color: '#475569' }}>Creates <code>Power_to_Mileage = Horsepower / Mileage_kmpl</code> to capture performance vs efficiency.</p>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
          <div>
            <h3 className="card-title" style={{ marginBottom: 2 }}>Dimensionality Reduction: Before vs After ({method})</h3>
            <p className="card-desc" style={{ marginBottom: 0 }}>{cur.desc}</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {Object.keys(projections).map((m) => (
              <button key={m} className={`btn ?{method === m ? 'btn-accent' : 'btn-outline'}`} onClick={() => setMethod(m)}>{m}</button>
            ))}
          </div>
        </div>

        <div className="grid-2">
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: 6, color: '#475569' }}>Before: 6 Raw Automobile Features</h4>
            <PlotlyChart
              data={[{ x: ['Engine_CC', 'Horsepower', 'Mileage', 'Age', 'KM_Driven', 'Price'], y: [0.85, 0.92, 0.74, 0.68, 0.61, 0.95], type: 'bar', marker: { color: '#94a3b8' } }]}
              layout={{ yaxis: { title: 'Importance' }, margin: { t: 10, r: 10, b: 45, l: 45 } }}
              style={{ width: '100%', height: '260px' }}
            />
          </div>
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: 6, color: '#0f213d' }}>After: {method} 2D Vehicle Space</h4>
            <PlotlyChart
              data={[
                { x: cur.x1, y: cur.y1, mode: 'markers', type: 'scatter', name: 'Performance / Luxury', marker: { size: 11, color: '#2563eb' } },
                { x: cur.x2, y: cur.y2, mode: 'markers', type: 'scatter', name: 'Economy / Family', marker: { size: 11, color: '#10b981' } },
              ]}
              layout={{ xaxis: { title: `?{method} Component 1` }, yaxis: { title: `?{method} Component 2` }, margin: { t: 10, r: 10, b: 40, l: 45 } }}
              style={{ width: '100%', height: '260px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
