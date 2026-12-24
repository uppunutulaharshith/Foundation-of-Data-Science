import React, { useMemo, useState } from 'react';
import { Car } from 'lucide-react';
import { formatINR } from '../utils/autoEngine';

export default function CarRecommendation({ dataset }) {
  const [budget, setBudget] = useState(4000000);
  const [fuel, setFuel] = useState('All');
  const [trans, setTrans] = useState('All');
  const [body, setBody] = useState('All');
  const [mode, setMode] = useState('hybrid');

  const recommendations = useMemo(() => {
    return dataset
      .filter((r) => typeof r.Price_INR === 'number')
      .map((r) => {
        let score = 50;
        if (r.Price_INR <= budget) score += 25;
        else score -= Math.min(30, Math.round((r.Price_INR - budget) / 100000));

        if (fuel !== 'All' && r.Fuel_Type === fuel) score += 15;
        if (trans !== 'All' && r.Transmission === trans) score += 10;
        if (body !== 'All' && r.Body_Type === body) score += 10;

        const collabBonus = r.Year >= 2023 ? 8 : 3;
        const finalScore = mode === 'content' ? score : mode === 'collab' ? 65 + collabBonus + (r.Mileage_kmpl || 15) * 0.5 : score + collabBonus;

        const reasons = [];
        if (r.Price_INR <= budget) reasons.push('Within budget');
        if (fuel !== 'All' && r.Fuel_Type === fuel) reasons.push(`Matches ${fuel}`);
        if (r.Mileage_kmpl >= 20) reasons.push('High fuel efficiency');
        if (r.Year >= 2023) reasons.push('Popular recent model');

        return { ...r, matchScore: Math.min(99, Math.max(40, Math.round(finalScore))), reason: reasons.join(' • ') || 'Balanced overall value' };
      })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 4);
  }, [dataset, budget, fuel, trans, body, mode]);

  return (
    <div>
      <div className="card">
        <h2 className="card-title">Intelligent Car Recommendation System</h2>
        <p className="card-desc">Select your preferences and filtering strategy (Content-Based, Collaborative, or Hybrid).</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 14 }}>
          <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
            Max Budget: {formatINR(budget)}
            <input type="range" min={1000000} max={7500000} step={250000} value={budget} onChange={(e) => setBudget(Number(e.target.value))} style={{ marginLeft: 8 }} />
          </label>
          <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
            <option value="All">Fuel: Any</option><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option>
          </select>
          <select value={trans} onChange={(e) => setTrans(e.target.value)}>
            <option value="All">Transmission: Any</option><option>Automatic</option><option>Manual</option>
          </select>
          <select value={body} onChange={(e) => setBody(e.target.value)}>
            <option value="All">Body: Any</option><option>Sedan</option><option>SUV</option><option>Hatchback</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className={`btn ${mode === 'hybrid' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setMode('hybrid')}>Hybrid</button>
          <button className={`btn ${mode === 'content' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setMode('content')}>Content-Based</button>
          <button className={`btn ${mode === 'collab' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setMode('collab')}>Collaborative</button>
        </div>
      </div>

      <div className="grid-2">
        {recommendations.map((car, idx) => (
          <div className="card" key={idx} style={{ marginBottom: 0, display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ background: '#0f213d', padding: 16, borderRadius: 12, color: '#38bdf8' }}>
              <Car size={32} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="card-title" style={{ marginBottom: 0 }}>{car.Brand} {car.Model} ({car.Year})</h3>
                <span className="badge">{car.matchScore}% Match</span>
              </div>
              <div style={{ fontSize: '0.86rem', color: '#0f213d', fontWeight: 700, marginTop: 4 }}>
                {formatINR(car.Price_INR)} • {car.Mileage_kmpl ?? 'N/A'} km/l
              </div>
              <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: 2 }}>
                {car.Fuel_Type} • {car.Transmission} • {car.Body_Type}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#2563eb', marginTop: 6, fontWeight: 600 }}>
                Why recommended: {car.reason}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
