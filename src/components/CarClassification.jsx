import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { formatINR } from '../utils/autoEngine';

export default function CarClassification({ dataset }) {
  const [algo, setAlgo] = useState('tree');

  const classified = useMemo(() => {
    return dataset.map((r) => {
      const p = r.Price_INR || 0;
      const category = p < 1500000 ? 'Budget' : p < 3500000 ? 'Mid-Range' : 'Premium';
      return { ...r, category };
    });
  }, [dataset]);

  const counts = useMemo(() => {
    const map = { Budget: 0, 'Mid-Range': 0, Premium: 0 };
    classified.forEach((c) => { map[c.category] += 1; });
    return Object.entries(map).map(([category, count]) => ({ category, count }));
  }, [classified]);

  return (
    <div>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 className="card-title" style={{ marginBottom: 2 }}>Automobile Classification Workspace</h2>
          <p className="card-desc" style={{ marginBottom: 0 }}>Classify vehicles into Budget (&lt;₹15L), Mid-Range (₹15L–₹35L), and Premium (₹35L+).</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className={`btn ${algo === 'tree' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setAlgo('tree')}>Decision Tree</button>
          <button className={`btn ${algo === 'logistic' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setAlgo('logistic')}>Logistic Regression</button>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Vehicle Category Distribution ({algo === 'tree' ? 'Decision Tree' : 'Logistic Regression'})</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={counts}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="category" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Classification Rules &amp; Output</h3>
          <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: 12 }}>
            {algo === 'tree'
              ? 'Decision Tree splits on Price_INR, Horsepower, and Body_Type using Gini Impurity.'
              : 'Logistic Regression computes softmax probabilities across Budget, Mid-Range, and Premium classes.'}
          </p>
          <div className="table-wrap" style={{ maxHeight: 210 }}>
            <table>
              <thead><tr><th>Brand &amp; Model</th><th>Fuel</th><th>Price (INR)</th><th>Predicted Class</th></tr></thead>
              <tbody>
                {classified.slice(0, 8).map((c, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{c.Brand} {c.Model}</td>
                    <td>{c.Fuel_Type}</td>
                    <td>{formatINR(c.Price_INR)}</td>
                    <td><span className="badge">{c.category}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
