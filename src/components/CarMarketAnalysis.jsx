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

export default function CarMarketAnalysis({ dataset }) {
  const [brand, setBrand] = useState('All');
  const [fuel, setFuel] = useState('All');
  const [trans, setTrans] = useState('All');
  const [body, setBody] = useState('All');
  const [maxPrice, setMaxPrice] = useState(7500000);

  const brands = useMemo(() => ['All', ...new Set(dataset.map((r) => r.Brand).filter(Boolean))], [dataset]);
  const fuels = useMemo(() => ['All', ...new Set(dataset.map((r) => r.Fuel_Type).filter(Boolean))], [dataset]);
  const bodies = useMemo(() => ['All', ...new Set(dataset.map((r) => r.Body_Type).filter(Boolean))], [dataset]);

  const filtered = useMemo(() => {
    return dataset.filter((r) => {
      if (brand !== 'All' && r.Brand !== brand) return false;
      if (fuel !== 'All' && r.Fuel_Type !== fuel) return false;
      if (trans !== 'All' && r.Transmission !== trans) return false;
      if (body !== 'All' && r.Body_Type !== body) return false;
      if (typeof r.Price_INR === 'number' && r.Price_INR > maxPrice) return false;
      return true;
    });
  }, [dataset, brand, fuel, trans, body, maxPrice]);

  const fuelComparison = useMemo(() => {
    const map = {};
    filtered.forEach((r) => {
      if (!r.Fuel_Type) return;
      if (!map[r.Fuel_Type]) map[r.Fuel_Type] = { fuel: r.Fuel_Type, count: 0, priceSum: 0, milSum: 0, milCount: 0 };
      map[r.Fuel_Type].count += 1;
      map[r.Fuel_Type].priceSum += r.Price_INR || 0;
      if (typeof r.Mileage_kmpl === 'number') {
        map[r.Fuel_Type].milSum += r.Mileage_kmpl;
        map[r.Fuel_Type].milCount += 1;
      }
    });
    return Object.values(map).map((f) => ({
      fuel: f.fuel,
      avgPrice: f.count ? Math.round(f.priceSum / f.count) : 0,
      avgMileage: f.milCount ? +(f.milSum / f.milCount).toFixed(1) : 0,
    }));
  }, [filtered]);

  return (
    <div>
      <div className="card">
        <h2 className="card-title">Car Market Analysis &amp; Interactive Filters</h2>
        <p className="card-desc">Filter by Brand, Fuel Type, Transmission, Body Type, and Maximum Price (INR).</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <select value={brand} onChange={(e) => setBrand(e.target.value)}>
            {brands.map((b) => <option key={b} value={b}>Brand: {b}</option>)}
          </select>
          <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
            {fuels.map((f) => <option key={f} value={f}>Fuel: {f}</option>)}
          </select>
          <select value={trans} onChange={(e) => setTrans(e.target.value)}>
            <option value="All">Transmission: All</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>
          <select value={body} onChange={(e) => setBody(e.target.value)}>
            {bodies.map((b) => <option key={b} value={b}>Body: {b}</option>)}
          </select>
          <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
            Max Price: {formatINR(maxPrice)}
            <input type="range" min={1000000} max={7500000} step={250000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} style={{ marginLeft: 8 }} />
          </label>
          <button
            className="btn btn-outline"
            onClick={() => {
              setBrand('All');
              setFuel('All');
              setTrans('All');
              setBody('All');
              setMaxPrice(7500000);
            }}
          >
            Reset Filters
          </button>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Average Price by Fuel Type (INR)</h3>
          {fuelComparison.length === 0 ? (
            <p style={{ color: '#64748b', fontSize: '0.88rem', padding: '40px 0', textAlign: 'center' }}>
              No vehicles match this filter combination. Click <strong>Reset Filters</strong> to view all vehicles.
            </p>
          ) : (
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={fuelComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="fuel" />
                  <YAxis tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} />
                  <Tooltip formatter={(v) => formatINR(v)} />
                  <Bar dataKey="avgPrice" fill="#0f213d" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="card-title">Average Mileage by Fuel Type (km/l)</h3>
          {fuelComparison.length === 0 ? (
            <p style={{ color: '#64748b', fontSize: '0.88rem', padding: '40px 0', textAlign: 'center' }}>
              No vehicles match this filter combination. Click <strong>Reset Filters</strong> to view all vehicles.
            </p>
          ) : (
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={fuelComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="fuel" />
                  <YAxis unit=" km/l" />
                  <Tooltip />
                  <Bar dataKey="avgMileage" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Filtered Vehicles ({filtered.length} cars)</h3>
        {filtered.length === 0 ? (
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>No vehicles match the selected filters. Try increasing Max Price or resetting filters to All.</p>
        ) : (
          <div className="table-wrap" style={{ maxHeight: 340 }}>
            <table>
              <thead>
                <tr><th>Brand</th><th>Model</th><th>Body</th><th>Fuel</th><th>Transmission</th><th>Year</th><th>Price (INR)</th><th>Mileage</th><th>HP</th></tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{r.Brand}</td>
                    <td>{r.Model}</td>
                    <td>{r.Body_Type}</td>
                    <td><span className="badge">{r.Fuel_Type}</span></td>
                    <td>{r.Transmission}</td>
                    <td>{r.Year}</td>
                    <td style={{ fontWeight: 600 }}>{formatINR(r.Price_INR)}</td>
                    <td>{r.Mileage_kmpl ?? 'N/A'} km/l</td>
                    <td>{r.Horsepower}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
