import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import PlotlyChart from './PlotlyChart';
import { computeStats, computeModeCategorical, computeCorrelationMatrix, formatINR } from '../utils/autoEngine';

export default function StatisticalAnalytics({ dataset }) {
  const priceStats = useMemo(() => computeStats(dataset, 'Price_INR'), [dataset]);
  const fuelMode = useMemo(() => computeModeCategorical(dataset, 'Fuel_Type'), [dataset]);

  const corrCols = ['Price_INR', 'Mileage_kmpl', 'Engine_CC', 'Horsepower', 'Year', 'KM_Driven'];
  const corrMatrix = useMemo(() => computeCorrelationMatrix(dataset, corrCols), [dataset]);

  const freqData = useMemo(() => {
    const bins = [
      { range: '₹8L–₹15L', count: 0 },
      { range: '₹15L–₹30L', count: 0 },
      { range: '₹30L–₹45L', count: 0 },
      { range: '₹45L+', count: 0 },
    ];
    dataset.forEach((r) => {
      const p = Number(r.Price_INR);
      if (Number.isNaN(p) || p <= 0) return;
      if (p < 1500000) bins[0].count += 1;
      else if (p < 3000000) bins[1].count += 1;
      else if (p < 4500000) bins[2].count += 1;
      else bins[3].count += 1;
    });
    return bins;
  }, [dataset]);

  return (
    <div>
      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Mean Car Price</div><div className="kpi-value" style={{ fontSize: '1.45rem' }}>{formatINR(priceStats.mean)}</div></div>
        <div className="kpi-card"><div className="kpi-label">Median Car Price</div><div className="kpi-value" style={{ fontSize: '1.45rem' }}>{formatINR(priceStats.median)}</div></div>
        <div className="kpi-card"><div className="kpi-label">Mode (Fuel Type)</div><div className="kpi-value" style={{ fontSize: '1.45rem' }}>{fuelMode}</div></div>
        <div className="kpi-card"><div className="kpi-label">Std Deviation</div><div className="kpi-value" style={{ fontSize: '1.45rem' }}>{formatINR(priceStats.std)}</div></div>
        <div className="kpi-card"><div className="kpi-label">Min – Max Price</div><div className="kpi-value" style={{ fontSize: '1.05rem' }}>{formatINR(priceStats.min)} – {formatINR(priceStats.max)}</div></div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Price Frequency Distribution</h3>
          <p className="card-desc">Number of vehicles across Indian Rupee price brackets.</p>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={freqData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="range" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f213d" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Automobile Correlation Heatmap</h3>
          <p className="card-desc">Horsepower &amp; Year correlate positively with Price; KM_Driven correlates negatively.</p>
          <PlotlyChart
            data={[{ z: corrMatrix, x: corrCols, y: corrCols, type: 'heatmap', colorscale: 'RdBu', zmin: -1, zmax: 1 }]}
            layout={{ margin: { t: 10, r: 10, b: 60, l: 95 } }}
            style={{ width: '100%', height: '260px' }}
          />
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Descriptive</div><p style={{ fontSize: '0.84rem', marginTop: 6 }}>Mean car price is <strong>{formatINR(priceStats.mean)}</strong>; {fuelMode} is the most common fuel.</p></div>
        <div className="kpi-card"><div className="kpi-label">Diagnostic</div><p style={{ fontSize: '0.84rem', marginTop: 6 }}>Higher Horsepower and newer Year strongly drive luxury pricing.</p></div>
        <div className="kpi-card"><div className="kpi-label">Predictive</div><p style={{ fontSize: '0.84rem', marginTop: 6 }}>Regression estimates car value from HP, Year, Engine CC &amp; KM Driven.</p></div>
        <div className="kpi-card"><div className="kpi-label">Prescriptive</div><p style={{ fontSize: '0.84rem', marginTop: 6 }}>Stocking Hybrid/Electric SUVs maximizes both efficiency and resale value.</p></div>
      </div>
    </div>
  );
}
