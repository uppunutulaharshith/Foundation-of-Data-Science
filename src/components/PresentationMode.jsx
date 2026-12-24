import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const SLIDES = [
  {
    tag: 'SMART AUTO ANALYTICS',
    title: 'Automobile Data Science & Market Insights',
    subtitle: 'End-to-End Real-World Analytics Platform',
    points: [
      'Applies Data Science, Machine Learning & BI to the Automobile Industry',
      'Analyzes pricing, fuel efficiency, vehicle segments, and buyer recommendations',
    ],
  },
  {
    tag: '1. RAW AUTOMOBILE DATA',
    title: 'Data Management & Ingestion',
    subtitle: 'Structured Fleet Records & CSV Upload',
    points: [
      '23+ vehicles across 10 global brands (Toyota, BMW, Tesla, Hyundai, Tata, etc.)',
      'Tracks Price, Mileage, Engine CC, Horsepower, Fuel Type & Transmission',
    ],
  },
  {
    tag: '2. DATA CLEANING',
    title: 'Data Preprocessing & Scaling',
    subtitle: 'Turning Messy Records into Clean Features',
    points: [
      'Detects & imputes missing values, removes duplicate records',
      'Normalizes numerical features [0, 1] and encodes categorical fuel/transmission types',
    ],
  },
  {
    tag: '3. STATISTICAL ANALYSIS',
    title: 'Descriptive, Diagnostic & Correlation Analysis',
    subtitle: 'Understanding Market Drivers',
    points: [
      'Computes Mean, Median, Mode, Variance & Standard Deviation of car prices',
      'Correlation Heatmap proves Horsepower & Year drive price, while KM Driven depreciates value',
    ],
  },
  {
    tag: '4. FEATURE ENGINEERING',
    title: 'Dimensionality Reduction (PCA, LDA, t-SNE, SVD)',
    subtitle: 'Compressing Complex Vehicle Attributes',
    points: [
      'Creates interaction features like Power-to-Mileage ratio',
      'Projects 6+ vehicle attributes into 2D space for clear visual separation',
    ],
  },
  {
    tag: '5. MACHINE LEARNING',
    title: 'Price Prediction, Classification & Clustering',
    subtitle: 'Supervised & Unsupervised Models',
    points: [
      'Regression (Linear, Multiple, Ridge, Lasso) estimates vehicle market price',
      'Decision Trees classify Budget/Mid-Range/Premium; K-Means segments Economy/Family/Performance/Luxury',
    ],
  },
  {
    tag: '6. MODEL EVALUATION',
    title: 'Measuring Accuracy & Generalization',
    subtitle: 'Regression, Classification & Clustering Metrics',
    points: [
      'Regression: MAE, MSE, RMSE & R² | Classification: Accuracy, Precision, Recall, F1 & Confusion Matrix',
      'Clustering: Silhouette Score & Davies-Bouldin Index + Overfitting/Underfitting checks',
    ],
  },
  {
    tag: '7. RECOMMENDATIONS & BUSINESS INSIGHTS',
    title: 'Hybrid Car Recommender & Strategic Decisions',
    subtitle: 'From Insights to Action',
    points: [
      'Hybrid Recommendation Engine matches buyers to cars by budget, fuel & body type',
      'Ethics & Five Cs ensure fair, unbiased pricing and customer telematics privacy',
    ],
  },
  {
    tag: 'THANK YOU',
    title: 'Thank You – SMART AUTO ANALYTICS',
    subtitle: 'Intelligent Automobile Data Science & Market Insights',
    points: [
      'Questions & Live Interactive Dashboard Demo Welcome!',
    ],
  },
];

export default function PresentationMode({ onClose }) {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(SLIDES.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1));
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="presentation-overlay">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <span className="badge badge-navy" style={{ fontSize: '0.85rem', padding: '6px 14px' }}>
          {slide.tag} • Slide {index + 1} / {SLIDES.length}
        </span>
        <button className="btn btn-outline" onClick={onClose} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}>
          <X size={16} /> Exit (Esc)
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 900, margin: '0 auto', width: '100%' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 10 }}>{slide.title}</h1>
        <p style={{ fontSize: '1.2rem', color: '#38bdf8', marginBottom: 28, fontWeight: 600 }}>{slide.subtitle}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {slide.points.map((pt, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.07)', padding: '16px 20px', borderRadius: 12, fontSize: '1.08rem', borderLeft: '4px solid #38bdf8' }}>
              {pt}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 24 }}>
        <button className="btn btn-outline" disabled={index === 0} onClick={() => setIndex((i) => Math.max(0, i - 1))}>
          <ChevronLeft size={16} /> Previous
        </button>
        <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.12)', borderRadius: 999, margin: '0 24px', overflow: 'hidden' }}>
          <div style={{ width: `?{((index + 1) / SLIDES.length) * 100}%`, height: '100%', background: '#38bdf8', transition: 'width 0.25s' }} />
        </div>
        <button className="btn btn-accent" disabled={index === SLIDES.length - 1} onClick={() => setIndex((i) => Math.min(SLIDES.length - 1, i + 1))}>
          Next <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
