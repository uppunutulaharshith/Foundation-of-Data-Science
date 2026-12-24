import React, { useMemo } from 'react';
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
import { Car, Award, IndianRupee, TrendingUp, Gauge, Cog } from 'lucide-react';
import { getAutoSummary, formatINR } from '../utils/autoEngine';

const COLORS = ['#0f213d', '#2563eb', '#10b981', '#f59e0b', '#8b5cf6'];

export default function OverviewPage({ dataset }) {
  const summary = useMemo(() => getAutoSummary(dataset), [dataset]);

  const byBrand = useMemo(() => {
    const map = {};
    dataset.forEach((r) => {
      if (!r.Brand) return;
      if (!map[r.Brand]) map[r.Brand] = { brand: r.Brand, priceSum: 0, milSum: 0, engSum: 0, count: 0, milCount: 0, engCount: 0 };
      if (typeof r.Price_INR === 'number') { map[r.Brand].priceSum += r.Price_INR; map[r.Brand].count += 1; }
      if (typeof r.Mileage_kmpl === 'number') { map[r.Brand].milSum += r.Mileage_kmpl; map[r.Brand].milCount += 1; }
      if (typeof r.Engine_CC === 'number' && r.Engine_CC > 0) { map[r.Brand].engSum += r.Engine_CC; map[r.Brand].engCount += 1; }
    });
    return Object.values(map).map((b) => ({
      brand: b.brand,
      avgPrice: b.count ? Math.round(b.priceSum / b.count) : 0,
      avgMileage: b.milCount ? +(b.milSum / b.milCount).toFixed(1) : 0,
      avgEngine: b.engCount ? Math.round(b.engSum / b.engCount) : 0,
    }));
  }, [dataset]);

  const byFuel = useMemo(() => {
    const map = {};
    dataset.forEach((r) => {
      if (r.Fuel_Type) map[r.Fuel_Type] = (map[r.Fuel_Type] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [dataset]);

  const byYear = useMemo(() => {
    const map = {};
    dataset.forEach((r) => {
      if (r.Year) map[r.Year] = (map[r.Year] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .map(([year, count]) => ({ year, count }));
  }, [dataset]);

  const priceDist = useMemo(() => {
    const bins = [
      { range: '< ₹15L', count: 0 },
      { range: '₹15L–₹30L', count: 0 },
      { range: '₹30L–₹45L', count: 0 },
      { range: '₹45L+', count: 0 },
    ];
    dataset.forEach((r) => {
      const p = r.Price_INR;
      if (typeof p !== 'number') return;
      if (p < 1500000) bins[0].count += 1;
      else if (p < 3000000) bins[1].count += 1;
      else if (p < 4500000) bins[2].count += 1;
      else bins[3].count += 1;
    });
    return bins;
  }, [dataset]);

  const kpis = [
    { label: 'Total Cars', value: summary.totalCars, sub: 'Sample Demonstration Fleet', icon: Car, color: '#2563eb' },
    { label: 'Total Car Brands', value: summary.totalBrands, sub: 'Global & Indian Makers', icon: Award, color: '#10b981' },
    { label: 'Average Car Price', value: formatINR(summary.avgPrice), sub: 'Market Mean (INR)', icon: IndianRupee, color: '#0f213d' },
    { label: 'Highest Car Price', value: formatINR(summary.maxPrice), sub: 'Luxury SUV Segment', icon: TrendingUp, color: '#f59e0b' },
    { label: 'Average Mileage', value: `${summary.avgMileage} km/l`, sub: 'Fleet Fuel Efficiency', icon: Gauge, color: '#06b6d4' },
    { label: 'Avg Engine Capacity', value: `${summary.avgEngine} cc`, sub: 'ICE & Hybrid Vehicles', icon: Cog, color: '#8b5cf6' },
  ];

  return (
    <div>
      <div className="card card-navy" style={{ marginBottom: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ maxWidth: 700 }}>
          <span className="badge badge-navy" style={{ marginBottom: 8 }}>SAMPLE AUTOMOBILE DEMONSTRATION DATASET</span>
          <h2 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: 6 }}>
            SMART AUTO ANALYTICS
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '0.93rem', lineHeight: 1.6 }}>
            <strong>Intelligent Automobile Data Science &amp; Market Insights:</strong> Analyzing {summary.totalCars} vehicles across {summary.totalBrands} leading brands.
            Electric &amp; Hybrid vehicles lead efficiency (29–32 km/l eq.), while luxury SUVs reach up to {formatINR(summary.maxPrice)}.
          </p>
        </div>
        <div style={{ background: 'rgba(56, 189, 248, 0.12)', padding: 20, borderRadius: 16, border: '1px solid rgba(56,189,248,0.28)' }}>
          <Car size={52} color="#38bdf8" />
        </div>
      </div>

      <div className="kpi-grid">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div className="kpi-card" key={k.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="kpi-label">{k.label}</div>
                <Icon size={18} color={k.color} />
              </div>
              <div className="kpi-value" style={{ fontSize: '1.5rem' }}>{k.value}</div>
              <div className="kpi-sub">{k.sub}</div>
            </div>
          );
        })}
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Average Car Price by Brand (INR)</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={byBrand}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="brand" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => formatINR(v)} />
                <Bar dataKey="avgPrice" fill="#0f213d" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Car Distribution by Fuel Type</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={byFuel} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={82} label>
                  {byFuel.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Average Mileage by Brand (km/l)</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={byBrand}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="brand" tick={{ fontSize: 11 }} />
                <YAxis unit=" km/l" tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="avgMileage" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Car Price Distribution</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={priceDist}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Manufacturing Year Trends</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <LineChart data={byYear}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Engine Capacity Comparison by Brand (cc)</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={byBrand}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="brand" tick={{ fontSize: 11 }} />
                <YAxis unit=" cc" tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="avgEngine" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
