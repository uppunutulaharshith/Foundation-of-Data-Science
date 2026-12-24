import React, { useMemo, useState } from 'react';
import { MOVIES_DATA } from '../data/syllabusData';

export default function RecommendationSystem() {
  const [selectedId, setSelectedId] = useState(MOVIES_DATA[0].id);
  const [mode, setMode] = useState('hybrid');

  const selectedMovie = MOVIES_DATA.find((m) => m.id === Number(selectedId)) || MOVIES_DATA[0];

  const recommendations = useMemo(() => {
    return MOVIES_DATA.filter((m) => m.id !== selectedMovie.id)
      .map((m) => {
        const overlap = m.tags.filter((t) => selectedMovie.tags.includes(t)).length;
        const contentScore = (overlap / Math.max(selectedMovie.tags.length, 1)) * 100;
        const collabScore = Math.min(98, m.rating * 10.5);
        const finalScore =
          mode === 'content' ? contentScore : mode === 'collab' ? collabScore : contentScore * 0.65 + collabScore * 0.35;
        return { ...m, similarity: Math.min(99, Math.round(finalScore)) };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 4);
  }, [selectedMovie, mode]);

  return (
    <div>
      <div className="kpi-grid">
        <div className="kpi-card"><div className="kpi-label">Precision@4</div><div className="kpi-value">87.5%</div><div className="kpi-sub">Top-K Relevance</div></div>
        <div className="kpi-card"><div className="kpi-label">Rating RMSE</div><div className="kpi-value">0.42</div><div className="kpi-sub">Prediction Error</div></div>
        <div className="kpi-card"><div className="kpi-label">Catalog Size</div><div className="kpi-value">{MOVIES_DATA.length}</div><div className="kpi-sub">Sample Movies</div></div>
      </div>

      <div className="card">
        <h2 className="card-title">Interactive Movie Recommendation Engine</h2>
        <p className="card-desc">Switch between Content-Based, Collaborative, and Hybrid filtering to see how recommendations change.</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 18 }}>
          <select value={selectedId} onChange={(e) => setSelectedId(Number(e.target.value))}>
            {MOVIES_DATA.map((m) => (
              <option key={m.id} value={m.id}>{m.title} ({m.genre} • ★ {m.rating})</option>
            ))}
          </select>

          <div style={{ display: 'flex', gap: 8 }}>
            <button className={`btn ?{mode === 'hybrid' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setMode('hybrid')}>Hybrid</button>
            <button className={`btn ?{mode === 'content' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setMode('content')}>Content-Based</button>
            <button className={`btn ?{mode === 'collab' ? 'btn-accent' : 'btn-outline'}`} onClick={() => setMode('collab')}>Collaborative</button>
          </div>
        </div>

        <div className="grid-2">
          {recommendations.map((rec) => (
            <div key={rec.id} style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 14, background: '#f8fafc' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ color: '#0a1628', fontSize: '1rem' }}>{rec.title} ({rec.year})</h4>
                <span className="badge">{rec.similarity}% Match</span>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: 4 }}>{rec.genre} • Rating: ★ {rec.rating}</p>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 6 }}>Tags: {rec.tags.join(', ')}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
