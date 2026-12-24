import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function ConclusionPage({ onStartPresentation }) {
  const qa = [
    {
      q: '1. What is Data Science?',
      a: 'Data Science is an interdisciplinary field that combines statistics, programming, machine learning, and domain knowledge to turn raw data into meaningful insights and smart decisions.',
    },
    {
      q: '2. How does Data Science work?',
      a: 'It follows a structured lifecycle: collecting raw data, cleaning and preprocessing it, exploring patterns (EDA), building and evaluating ML models, and deploying insights through dashboards.',
    },
    {
      q: '3. How do Machine Learning and Analytics help?',
      a: 'Analytics explains what happened and why, while Machine Learning predicts future outcomes, classifies risks, groups similar customers, and powers personalized recommendations.',
    },
    {
      q: '4. How is Data Science used in real life?',
      a: 'From Netflix movie recommendations and fraud detection in banking to disease prediction in healthcare and traffic optimization in smart cities.',
    },
    {
      q: '5. Why are Ethics important?',
      a: 'Data Science impacts real human lives. Following the Five Cs (Consent, Clarity, Consistency, Control, Consequences) ensures fairness, privacy, and trust.',
    },
  ];

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>FINAL SUMMARY</span>
        <h2 className="card-title">Conclusion – Foundation of Data Science</h2>
        <p className="card-desc">Key takeaways for our December 28 College Presentation.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 24 }}>
        {qa.map((item) => (
          <div className="card" key={item.q} style={{ marginBottom: 0 }}>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={18} color="#10b981" /> {item.q}
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#475569' }}>{item.a}</p>
          </div>
        ))}
      </div>

      <div className="card card-navy" style={{ textAlign: 'center', padding: '36px 24px' }}>
        <Sparkles size={32} color="#38bdf8" style={{ marginBottom: 10 }} />
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>
          Thank You – Foundation of Data Science
        </h2>
        <p style={{ color: '#cbd5e1', marginBottom: 18 }}>
          From Raw Data to Intelligent Decisions
        </p>
        <button className="btn btn-accent" onClick={onStartPresentation}>
          Launch Full-Screen Presentation Mode
        </button>
      </div>
    </div>
  );
}
