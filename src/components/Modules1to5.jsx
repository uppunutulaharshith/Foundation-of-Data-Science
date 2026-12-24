import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ScatterChart,
  Scatter,
  ZAxis,
  LineChart,
  Line,
} from 'recharts';
import PlotlyChart from './PlotlyChart';

export function Module1() {
  const [sliceStart, setSliceStart] = useState(1);
  const [sliceEnd, setSliceEnd] = useState(4);
  const arr = [12, 25, 38, 44, 59, 71];
  const sliced = arr.slice(sliceStart, sliceEnd);

  const workflow = [
    { step: '1. Problem Definition', desc: 'Understand business/research goal' },
    { step: '2. Data Collection', desc: 'APIs, CSVs, Databases, Sensors' },
    { step: '3. Data Preprocessing', desc: 'Clean nulls, outliers, encode' },
    { step: '4. EDA', desc: 'Discover patterns & correlations' },
    { step: '5. Modeling', desc: 'Train ML/Statistical models' },
    { step: '6. Deployment', desc: 'Dashboards, APIs, Decisions' },
  ];

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE I</span>
        <h2 className="card-title">Basics of Data Science</h2>
        <p className="card-desc">
          Introduction to AI, Machine Learning & Data Science, Data Science Classification, Process, Data Types, Preprocessing, and NumPy Arrays.
        </p>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="card">
          <h3 className="card-title">AI vs ML vs Data Science</h3>
          <p style={{ fontSize: '0.85rem', color: '#475569' }}>
            <strong>Artificial Intelligence (AI):</strong> Broadest field—machines mimicking human intelligence.<br />
            <strong>Machine Learning (ML):</strong> Subset of AI—algorithms that learn patterns from data.<br />
            <strong>Data Science:</strong> Interdisciplinary field combining statistics, ML, and domain knowledge to extract insights.
          </p>
        </div>
        <div className="card">
          <h3 className="card-title">Data Science Classification</h3>
          <p style={{ fontSize: '0.85rem', color: '#475569' }}>
            • <strong>Descriptive:</strong> What happened?<br />
            • <strong>Diagnostic:</strong> Why did it happen?<br />
            • <strong>Predictive:</strong> What will happen?<br />
            • <strong>Prescriptive:</strong> What should we do?
          </p>
        </div>
        <div className="card">
          <h3 className="card-title">Data Types & Preprocessing</h3>
          <p style={{ fontSize: '0.85rem', color: '#475569' }}>
            <strong>Types:</strong> Structured (tables), Semi-structured (JSON/XML), Unstructured (text, images).<br />
            <strong>Preprocessing:</strong> Handling missing values, removing duplicates, encoding categories, and scaling features.
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Visual Data Science Workflow Diagram</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
          {workflow.map((w, i) => (
            <div
              key={w.step}
              style={{
                flex: '1 1 150px',
                background: i % 2 === 0 ? '#0f213d' : '#1e3a63',
                color: '#fff',
                padding: '14px 12px',
                borderRadius: 10,
                textAlign: 'center',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#38bdf8' }}>{w.step}</div>
              <div style={{ fontSize: '0.76rem', color: '#e2e8f0', marginTop: 4 }}>{w.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Interactive NumPy Array Indexing, Slicing & Attributes</h3>
        <p className="card-desc">
          Array: <code>arr = np.array([12, 25, 38, 44, 59, 71])</code> | <code>ndim = 1</code> | <code>shape = (6,)</code> | <code>dtype = int64</code>
        </p>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 14 }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            Start Index:
            <input type="number" min={0} max={5} value={sliceStart} onChange={(e) => setSliceStart(Number(e.target.value))} style={{ marginLeft: 8, width: 70 }} />
          </label>
          <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            End Index:
            <input type="number" min={1} max={6} value={sliceEnd} onChange={(e) => setSliceEnd(Number(e.target.value))} style={{ marginLeft: 8, width: 70 }} />
          </label>
          <div className="badge" style={{ fontSize: '0.85rem', padding: '6px 14px' }}>
            arr[{sliceStart}:{sliceEnd}] = [{sliced.join(', ')}]
          </div>
        </div>
      </div>
    </div>
  );
}

export function Module2() {
  const [normMode, setNormMode] = useState('raw');
  const raw = [
    { dept: 'AI', avgScore: 80, normScore: 0.65 },
    { dept: 'CS', avgScore: 89.5, normScore: 0.92 },
    { dept: 'DS', avgScore: 78, normScore: 0.58 },
  ];

  const libs = [
    { name: 'NumPy', role: 'Fast N-dimensional arrays & linear algebra' },
    { name: 'Pandas', role: 'DataFrames, filtering, grouping, CSV/SQL I/O' },
    { name: 'SciPy', role: 'Scientific computing, stats, optimization' },
    { name: 'Scikit-learn', role: 'ML algorithms, preprocessing, metrics' },
    { name: 'Matplotlib & Seaborn', role: 'Static & statistical data visualization' },
  ];

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE II</span>
        <h2 className="card-title">Toolboxes for Data Scientists</h2>
        <p className="card-desc">
          Python ecosystem: NumPy, Pandas, SciPy, Scikit-learn, Matplotlib, Seaborn, and data manipulation (filtering, sorting, grouping, normalization).
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Core Python Libraries</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Library</th><th>Primary Purpose</th></tr>
              </thead>
              <tbody>
                {libs.map((l) => (
                  <tr key={l.name}>
                    <td style={{ fontWeight: 700, color: '#0f213d' }}>{l.name}</td>
                    <td>{l.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <h3 className="card-title" style={{ marginBottom: 0 }}>Pandas GroupBy & Normalization</h3>
            <select value={normMode} onChange={(e) => setNormMode(e.target.value)}>
              <option value="raw">Raw Mean Score</option>
              <option value="norm">Min-Max Normalized (0–1)</option>
            </select>
          </div>
          <p className="card-desc">
            <code>df.groupby('Department')['Final_Score'].mean()</code>
          </p>
          <div style={{ width: '100%', height: 230 }}>
            <ResponsiveContainer>
              <BarChart data={raw}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="dept" />
                <YAxis />
                <Tooltip />
                <Bar dataKey={normMode === 'raw' ? 'avgScore' : 'normScore'} fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Module3() {
  const analyticsTypes = [
    { type: 'Descriptive', q: 'What happened?', ex: 'Average student score is 82.5%' },
    { type: 'Diagnostic', q: 'Why did it happen?', ex: 'Low attendance (<75%) correlated with lower scores' },
    { type: 'Predictive', q: 'What will happen?', ex: 'Regression predicts 91% score for 8 hrs study' },
    { type: 'Prescriptive', q: 'What should we do?', ex: 'Recommend 6+ study hours & tutoring' },
  ];

  const freqData = [
    { range: '50-60', count: 1 },
    { range: '61-70', count: 2 },
    { range: '71-80', count: 3 },
    { range: '81-90', count: 3 },
    { range: '91-100', count: 3 },
  ];

  const scatterData = [
    { hours: 2.5, score: 58 }, { hours: 3.0, score: 63 }, { hours: 4.0, score: 71 },
    { hours: 5.0, score: 77 }, { hours: 6.0, score: 84 }, { hours: 7.2, score: 90 },
    { hours: 8.0, score: 95 }, { hours: 9.0, score: 97 },
  ];

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE III</span>
        <h2 className="card-title">Data Analysis and Data Analytics</h2>
        <p className="card-desc">
          Descriptive, Diagnostic, Predictive, Prescriptive Analytics, Exploratory Data Analysis (EDA), Frequency Distributions, and Correlation.
        </p>
      </div>

      <div className="kpi-grid">
        {analyticsTypes.map((a) => (
          <div className="kpi-card" key={a.type}>
            <div className="kpi-label">{a.type} Analytics</div>
            <div style={{ fontWeight: 700, color: '#0f213d', margin: '6px 0' }}>{a.q}</div>
            <div style={{ fontSize: '0.8rem', color: '#475569' }}>{a.ex}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Frequency Distribution (Score Bins)</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={freqData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f213d" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Correlation Analysis (Study Hours vs Score, r = 0.98)</h3>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="hours" name="Study Hours" unit="h" />
                <YAxis type="number" dataKey="score" name="Final Score" unit="%" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Students" data={scatterData} fill="#2563eb" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Module4() {
  const [method, setMethod] = useState('PCA');

  const projections = {
    PCA: {
      desc: 'Principal Component Analysis (PCA) maximizes variance along orthogonal axes (PC1, PC2).',
      x1: [2.1, 2.5, 1.9, 2.8], y1: [1.2, 1.5, 0.9, 1.7],
      x2: [-1.8, -2.2, -1.5, -2.4], y2: [-0.9, -1.3, -0.7, -1.1],
    },
    LDA: {
      desc: 'Linear Discriminant Analysis (LDA) maximizes separation between known classes.',
      x1: [3.0, 3.2, 2.9, 3.4], y1: [0.5, 0.7, 0.4, 0.6],
      x2: [-2.8, -3.1, -2.6, -3.0], y2: [-0.4, -0.6, -0.3, -0.5],
    },
    't-SNE': {
      desc: 't-SNE preserves local neighborhood structure for non-linear 2D visualization.',
      x1: [12, 14, 11, 13], y1: [8, 9, 7, 10],
      x2: [-11, -13, -10, -12], y2: [-7, -9, -6, -8],
    },
    SVD: {
      desc: 'Singular Value Decomposition (SVD) factorizes the data matrix into U Σ V^T.',
      x1: [1.5, 1.8, 1.4, 2.0], y1: [0.8, 1.0, 0.7, 1.1],
      x2: [-1.4, -1.7, -1.2, -1.9], y2: [-0.7, -0.9, -0.6, -1.0],
    },
  };

  const cur = projections[method];

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE IV</span>
        <h2 className="card-title">Dimensionality Reduction & Feature Engineering</h2>
        <p className="card-desc">
          PCA, LDA, t-SNE, SVD, Feature Extraction, Feature Selection, Feature Transformation, and Interaction Features.
        </p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 10 }}>
          <div>
            <h3 className="card-title" style={{ marginBottom: 2 }}>Interactive 2D Projection Demo ({method})</h3>
            <p className="card-desc" style={{ marginBottom: 0 }}>{cur.desc}</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {Object.keys(projections).map((m) => (
              <button
                key={m}
                className={`btn ?{method === m ? 'btn-accent' : 'btn-outline'}`}
                onClick={() => setMethod(m)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <PlotlyChart
          data={[
            { x: cur.x1, y: cur.y1, mode: 'markers', type: 'scatter', name: 'Class A (High Performers)', marker: { size: 12, color: '#2563eb' } },
            { x: cur.x2, y: cur.y2, mode: 'markers', type: 'scatter', name: 'Class B (Needs Support)', marker: { size: 12, color: '#f59e0b' } },
          ]}
          layout={{
            xaxis: { title: `?{method} Component 1` },
            yaxis: { title: `?{method} Component 2` },
            margin: { t: 20, r: 20, b: 45, l: 50 },
          }}
          style={{ width: '100%', height: '300px' }}
        />
      </div>
    </div>
  );
}

export function Module5() {
  const modelComparison = [
    { model: 'Multiple Reg.', type: 'Regression', score: 89 },
    { model: 'Ridge (L2)', type: 'Regression', score: 91 },
    { model: 'Lasso (L1)', type: 'Regression', score: 90 },
    { model: 'Logistic Reg.', type: 'Classification', score: 87 },
    { model: 'Decision Tree', type: 'Classification', score: 92 },
    { model: 'K-Means', type: 'Clustering', score: 84 },
    { model: 'Hierarchical', type: 'Clustering', score: 82 },
  ];

  const clusters = [
    { x: 2, y: 3, z: 10 }, { x: 2.5, y: 3.5, z: 10 }, { x: 1.8, y: 2.8, z: 10 },
    { x: 7, y: 8, z: 20 }, { x: 7.5, y: 8.2, z: 20 }, { x: 8.1, y: 7.6, z: 20 },
  ];

  return (
    <div>
      <div className="card card-navy">
        <span className="badge badge-navy" style={{ marginBottom: 8 }}>MODULE V</span>
        <h2 className="card-title">Data Models</h2>
        <p className="card-desc">
          Regression (Multiple, Ridge, Lasso), Classification (Logistic Regression, Decision Trees), and Clustering (K-Means, Hierarchical).
        </p>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Model Performance Comparison (Sample Data)</h3>
          <div style={{ width: '100%', height: 270 }}>
            <ResponsiveContainer>
              <BarChart data={modelComparison}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="model" tick={{ fontSize: 11 }} />
                <YAxis domain={[70, 100]} unit="%" />
                <Tooltip />
                <Bar dataKey="score" fill="#1e3a63" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">K-Means Clustering (K = 2 Centroids)</h3>
          <div style={{ width: '100%', height: 270 }}>
            <ResponsiveContainer>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" name="Feature 1" />
                <YAxis type="number" dataKey="y" name="Feature 2" />
                <ZAxis type="number" dataKey="z" range={[80, 200]} />
                <Tooltip />
                <Scatter name="Clusters" data={clusters} fill="#10b981" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
