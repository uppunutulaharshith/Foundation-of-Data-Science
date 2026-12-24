import React, { useState } from 'react';
import { AUTO_ETHICS_CASE } from '../data/autoData';

export default function DataEthics() {
  const [selectedOption, setSelectedOption] = useState(null);

  const pillars = [
    { title: 'Data Ownership & Customer Privacy', desc: 'Vehicle telematics, GPS, and buyer records belong to the customer; anonymize PII.' },
    { title: 'Responsible Data Collection', desc: 'Obtain explicit driver consent before collecting driving behavior or location logs.' },
    { title: 'Data Security & Protection', desc: 'Encrypt connected-car data in transit and at rest; enforce strict access controls.' },
    { title: 'Bias in Automobile Price Prediction', desc: 'Audit pricing models to ensure ZIP code or demographic proxies do not undervalue cars.' },
  ];

  return (
    <div>
      <div className="grid-2" style={{ marginBottom: 20 }}>
        {pillars.map((p) => (
          <div className="card" key={p.title} style={{ marginBottom: 0 }}>
            <h3 className="card-title">{p.title}</h3>
            <p style={{ fontSize: '0.86rem', color: '#475569' }}>{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="card-title">The Five Cs of Responsible Automobile Data Science</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
          {['1. Consent', '2. Clarity', '3. Consistency', '4. Control & Transparency', '5. Consequences'].map((c) => (
            <div key={c} className="badge" style={{ fontSize: '0.84rem', padding: '8px 14px' }}>{c}</div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Interactive Case Study: {AUTO_ETHICS_CASE.title}</h3>
        <p style={{ fontSize: '0.9rem', color: '#334155', marginBottom: 16 }}>{AUTO_ETHICS_CASE.scenario}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {AUTO_ETHICS_CASE.options.map((opt) => {
            const isChosen = selectedOption === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setSelectedOption(opt.id)}
                style={{
                  textAlign: 'left',
                  padding: '12px 16px',
                  borderRadius: 10,
                  border: isChosen ? `2px solid ?{opt.isResponsible ? '#10b981' : '#f43f5e'}` : '1px solid #cbd5e1',
                  background: isChosen ? (opt.isResponsible ? '#ecfdf5' : '#fff1f2') : '#fff',
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                }}
              >
                Option {opt.id}: {opt.label}
              </button>
            );
          })}
        </div>

        {selectedOption && (
          <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
            <strong>Analysis: </strong>
            {AUTO_ETHICS_CASE.options.find((o) => o.id === selectedOption)?.explanation}
          </div>
        )}
      </div>
    </div>
  );
}
