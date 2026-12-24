import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { runKMeansCars, formatINR } from '../utils/autoEngine';

export default function CarClustering({ dataset }) {
  const [algo, setAlgo] = useState('kmeans');
  const clustered = useMemo(() => runKMeansCars(dataset, algo), [dataset, algo]);

  const segments = ['Economy Vehicles', 'Family Vehicles', 'Performance Vehicles', 'Premium Vehicles'];
  const colors = ['#10b981', '#2563eb', '#f59e0b', '#0f213d'];

  const counts = useMemo(() => {
    return segments.map((s, idx) => ({
      name: s,
      color: colors[idx],
      count: clustered.filter((c) => c.clusterLabel === s).length,
    }));
  }, [clustered]);

  return (
    <div>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 className="card-title" style={{ marginBottom: 2 }}>Automobile Market Segmentation (Clustering)</h2>
          <p className="card-desc" style={{ marginBottom: 0 }}>Group vehicles by Price (INR), Mileage, Engine CC, Horsepower, and Age.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className={`btn ${algo === 'kmeans' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setAlgo('kmeans')}>K-Means (K=4)</button>
          <button className={`btn ${algo === 'hierarchical' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setAlgo('hierarchical')}>Hierarchical Clustering</button>
        </div>
      </div>

      <div className="kpi-grid">
        {counts.map((c) => (
          <div className="kpi-card" key={c.name} style={{ borderTop: `4px solid ${c.color}` }}>
            <div className="kpi-label">{c.name}</div>
            <div className="kpi-value">{c.count}</div>
            <div className="kpi-sub">Vehicles Assigned</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="card-title">Vehicle Clusters: Horsepower vs Price ({algo === 'kmeans' ? 'K-Means' : 'Hierarchical'})</h3>
        <div style={{ width: '100%', height: 320 }}>
          <ResponsiveContainer>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" dataKey="Horsepower" name="Horsepower" unit=" HP" />
              <YAxis type="number" dataKey="Price_INR" name="Price" tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
              <Tooltip
                formatter={(value, name) => (name === 'Price' ? formatINR(value) : `${value} HP`)}
                labelFormatter={(_, payload) => payload?.[0]?.payload?.name || ''}
              />
              <Legend />
              {segments.map((seg, idx) => (
                <Scatter key={seg} name={seg} data={clustered.filter((c) => c.clusterLabel === seg)} fill={colors[idx]} />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
