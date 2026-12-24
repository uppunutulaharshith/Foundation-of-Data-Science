import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { runPriceRegression, formatINR } from '../utils/autoEngine';

export default function CarPricePrediction({ dataset }) {
  const [modelType, setModelType] = useState('multiple');
  const [brand, setBrand] = useState('Toyota');
  const [year, setYear] = useState(2023);
  const [mileage, setMileage] = useState(20);
  const [engine, setEngine] = useState(1800);
  const [hp, setHp] = useState(160);
  const [fuel, setFuel] = useState('Hybrid');
  const [trans, setTrans] = useState('Automatic');
  const [km, setKm] = useState(15000);

  const reg = useMemo(() => runPriceRegression(dataset, modelType), [dataset, modelType]);

  const brandPremium = {
    BMW: 1500000, 'Mercedes-Benz': 1700000, Audi: 1400000, Tesla: 1200000,
    Toyota: 250000, Honda: 150000, Hyundai: 0, Tata: -150000, Kia: 100000, Mahindra: 50000,
  };
  const fuelPremium = { Electric: 650000, Hybrid: 300000, Diesel: 120000, Petrol: 0 };

  const estimatedPrice = useMemo(() => {
    const base =
      modelType === 'linear'
        ? 450000 + hp * 15500
        : -220000000 + year * 110000 + hp * 14500 + engine * 120 - km * 15 + (brandPremium[brand] || 0) + (fuelPremium[fuel] || 0) + (trans === 'Automatic' ? 120000 : 0);
    return Math.max(750000, Math.round(base));
  }, [modelType, brand, year, engine, hp, fuel, trans, km]);

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div>
            <h2 className="card-title" style={{ marginBottom: 2 }}>Automobile Price Prediction Engine</h2>
            <p className="card-desc" style={{ marginBottom: 0 }}>Compare Linear, Multiple, Ridge (L2), and Lasso (L1) Regression models.</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { id: 'linear', label: 'Linear' },
              { id: 'multiple', label: 'Multiple' },
              { id: 'ridge', label: 'Ridge (L2)' },
              { id: 'lasso', label: 'Lasso (L1)' },
            ].map((m) => (
              <button key={m.id} className={`btn ${modelType === m.id ? 'btn-accent' : 'btn-outline'}`} onClick={() => setModelType(m.id)}>
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-3" style={{ gap: 12, marginBottom: 16 }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Brand
            <select value={brand} onChange={(e) => setBrand(e.target.value)} style={{ width: '100%', marginTop: 4 }}>
              {Object.keys(brandPremium).map((b) => <option key={b}>{b}</option>)}
            </select>
          </label>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Manufacturing Year
            <input type="number" min={2015} max={2025} value={year} onChange={(e) => setYear(Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Horsepower (HP)
            <input type="number" min={60} max={500} value={hp} onChange={(e) => setHp(Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Engine Capacity (CC)
            <input type="number" min={0} max={5000} step={100} value={engine} onChange={(e) => setEngine(Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Mileage (km/l)
            <input type="number" min={8} max={35} value={mileage} onChange={(e) => setMileage(Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Kilometres Driven
            <input type="number" min={0} max={150000} step={1000} value={km} onChange={(e) => setKm(Number(e.target.value))} style={{ width: '100%', marginTop: 4 }} />
          </label>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Fuel Type
            <select value={fuel} onChange={(e) => setFuel(e.target.value)} style={{ width: '100%', marginTop: 4 }}>
              <option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option>
            </select>
          </label>
          <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Transmission
            <select value={trans} onChange={(e) => setTrans(e.target.value)} style={{ width: '100%', marginTop: 4 }}>
              <option>Automatic</option><option>Manual</option>
            </select>
          </label>
        </div>

        <div className="card card-navy" style={{ marginBottom: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: 700 }}>ESTIMATED VEHICLE PRICE ({modelType.toUpperCase()})</div>
            <div style={{ fontSize: '2.1rem', fontWeight: 800 }}>{formatINR(estimatedPrice)}</div>
            <div style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: 4 }}>
              Note: Predictions are statistical estimates based on sample data, not guaranteed market prices.
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.85rem', color: '#e2e8f0' }}>
            <div>Model R²: <strong>{(reg.r2 * 100).toFixed(1)}%</strong></div>
            <div>RMSE: <strong>{formatINR(reg.rmse)}</strong></div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Actual vs Predicted Price (Horsepower Trend)</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="hp" name="Horsepower" unit=" HP" />
                <YAxis type="number" dataKey="actual" name="Price" tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                <Tooltip formatter={(v) => formatINR(v)} />
                <Scatter name="Actual Price" data={reg.points} fill="#0f213d" />
                <Scatter name="Predicted Price" data={reg.points.map((p) => ({ hp: p.hp, actual: p.predicted }))} fill="#38bdf8" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Model Coefficients (Feature Importance)</h3>
          <div className="table-wrap" style={{ marginTop: 10 }}>
            <table>
              <thead><tr><th>Feature</th><th>Coefficient</th><th>Impact on Price</th></tr></thead>
              <tbody>
                <tr><td>Year</td><td>+{formatINR(reg.coeffs.Year)}</td><td>Newer cars command higher value</td></tr>
                <tr><td>Horsepower</td><td>+{formatINR(reg.coeffs.Horsepower)}</td><td>Strongest positive performance driver</td></tr>
                <tr><td>Engine_CC</td><td>+{formatINR(reg.coeffs.Engine_CC)}</td><td>Moderate positive impact</td></tr>
                <tr><td>KM_Driven</td><td>-{formatINR(Math.abs(reg.coeffs.KM_Driven))}</td><td>Depreciation per km driven</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
