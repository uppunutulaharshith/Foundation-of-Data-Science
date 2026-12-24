import React, { useMemo, useState } from 'react';
import Papa from 'papaparse';
import { Upload, RotateCcw, Sparkles, ArrowUpDown } from 'lucide-react';
import PlotlyChart from './PlotlyChart';
import { SAMPLE_DATASET } from '../data/syllabusData';

export default function DatasetExplorer({ dataset, setDataset, datasetName, setDatasetName }) {
  const [filterText, setFilterText] = useState('');
  const [sortCol, setSortCol] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [preprocessed, setPreprocessed] = useState(false);

  const columns = useMemo(() => (dataset.length > 0 ? Object.keys(dataset[0]) : []), [dataset]);

  const numericColumns = useMemo(() => {
    if (dataset.length === 0) return [];
    return columns.filter((col) =>
      dataset.some((row) => typeof row[col] === 'number' && !Number.isNaN(row[col]))
    );
  }, [dataset, columns]);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.data && results.data.length > 0) {
          setDataset(results.data);
          setDatasetName(file.name);
          setPreprocessed(false);
          setSortCol('');
        }
      },
    });
  };

  const handleReset = () => {
    setDataset(SAMPLE_DATASET);
    setDatasetName('Sample Demonstration Dataset (Student Performance)');
    setPreprocessed(false);
    setFilterText('');
    setSortCol('');
  };

  const handlePreprocess = () => {
    if (dataset.length === 0) return;
    const means = {};
    numericColumns.forEach((col) => {
      const vals = dataset.map((r) => r[col]).filter((v) => typeof v === 'number' && !Number.isNaN(v));
      means[col] = vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2) : 0;
    });

    const cleaned = dataset.map((row) => {
      const copy = { ...row };
      numericColumns.forEach((col) => {
        if (copy[col] === null || copy[col] === undefined || Number.isNaN(copy[col])) {
          copy[col] = means[col];
        }
      });
      return copy;
    });

    setDataset(cleaned);
    setPreprocessed(true);
  };

  const filteredAndSorted = useMemo(() => {
    let rows = dataset;
    if (filterText.trim()) {
      const q = filterText.toLowerCase();
      rows = rows.filter((r) =>
        Object.values(r).some((v) => String(v ?? '').toLowerCase().includes(q))
      );
    }
    if (sortCol) {
      rows = [...rows].sort((a, b) => {
        const va = a[sortCol];
        const vb = b[sortCol];
        if (va == null) return 1;
        if (vb == null) return -1;
        if (typeof va === 'number' && typeof vb === 'number') return sortAsc ? va - vb : vb - va;
        return sortAsc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
      });
    }
    return rows;
  }, [dataset, filterText, sortCol, sortAsc]);

  const stats = useMemo(() => {
    return numericColumns.map((col) => {
      const vals = dataset.map((r) => r[col]).filter((v) => typeof v === 'number' && !Number.isNaN(v));
      const n = vals.length;
      const missing = dataset.length - n;
      const mean = n ? vals.reduce((a, b) => a + b, 0) / n : 0;
      const min = n ? Math.min(...vals) : 0;
      const max = n ? Math.max(...vals) : 0;
      const std = n ? Math.sqrt(vals.reduce((s, v) => s + (v - mean) ** 2, 0) / n) : 0;
      return { col, n, missing, mean: mean.toFixed(2), min: min.toFixed(2), max: max.toFixed(2), std: std.toFixed(2) };
    });
  }, [dataset, numericColumns]);

  const corrMatrix = useMemo(() => {
    if (numericColumns.length < 2) return null;
    const z = numericColumns.map((c1) =>
      numericColumns.map((c2) => {
        const pairs = dataset
          .map((r) => [r[c1], r[c2]])
          .filter(([a, b]) => typeof a === 'number' && typeof b === 'number' && !Number.isNaN(a) && !Number.isNaN(b));
        if (pairs.length < 2) return 0;
        const m1 = pairs.reduce((s, p) => s + p[0], 0) / pairs.length;
        const m2 = pairs.reduce((s, p) => s + p[1], 0) / pairs.length;
        let num = 0, d1 = 0, d2 = 0;
        pairs.forEach(([a, b]) => {
          num += (a - m1) * (b - m2);
          d1 += (a - m1) ** 2;
          d2 += (b - m2) ** 2;
        });
        const denom = Math.sqrt(d1 * d2);
        return denom === 0 ? 0 : +(num / denom).toFixed(2);
      })
    );
    return z;
  }, [dataset, numericColumns]);

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <span className="badge" style={{ marginBottom: 6 }}>ACTIVE DATASET</span>
            <h2 className="card-title">{datasetName}</h2>
            <p className="card-desc" style={{ marginBottom: 0 }}>
              Upload any CSV file to run live filtering, sorting, missing-value preprocessing, statistics, and correlation analysis.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <label className="btn btn-accent" style={{ cursor: 'pointer' }}>
              <Upload size={15} /> Upload CSV
              <input type="file" accept=".csv" onChange={handleFileUpload} style={{ display: 'none' }} />
            </label>
            <button className="btn btn-primary" onClick={handlePreprocess}>
              <Sparkles size={15} /> {preprocessed ? 'Imputed Missing Values ✓' : 'Impute Missing Values (Mean)'}
            </button>
            <button className="btn btn-outline" onClick={handleReset}>
              <RotateCcw size={15} /> Reset Sample
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
          <h3 className="card-title" style={{ marginBottom: 0 }}>
            Dataset Table ({filteredAndSorted.length} rows)
          </h3>
          <input
            type="text"
            placeholder="Search / filter rows..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            style={{ width: 240 }}
          />
        </div>
        <div className="table-wrap" style={{ maxHeight: 320 }}>
          <table>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th
                    key={col}
                    onClick={() => {
                      if (sortCol === col) setSortAsc(!sortAsc);
                      else {
                        setSortCol(col);
                        setSortAsc(true);
                      }
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      {col} <ArrowUpDown size={12} />
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredAndSorted.slice(0, 50).map((row, idx) => (
                <tr key={idx}>
                  {columns.map((col) => (
                    <td key={col}>
                      {row[col] === null || row[col] === undefined || Number.isNaN(row[col]) ? (
                        <span style={{ color: '#f43f5e', fontWeight: 700 }}>NULL</span>
                      ) : (
                        String(row[col])
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Descriptive Statistics</h3>
          <p className="card-desc">Live summary of numeric columns (Count, Missing, Mean, Min, Max, Std Dev).</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Count</th>
                  <th>Missing</th>
                  <th>Mean</th>
                  <th>Min</th>
                  <th>Max</th>
                  <th>Std</th>
                </tr>
              </thead>
              <tbody>
                {stats.map((s) => (
                  <tr key={s.col}>
                    <td style={{ fontWeight: 600 }}>{s.col}</td>
                    <td>{s.n}</td>
                    <td style={{ color: s.missing > 0 ? '#f43f5e' : '#10b981', fontWeight: 600 }}>{s.missing}</td>
                    <td>{s.mean}</td>
                    <td>{s.min}</td>
                    <td>{s.max}</td>
                    <td>{s.std}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Live Correlation Heatmap</h3>
          <p className="card-desc">Pearson correlation (-1 to +1) computed directly from your active dataset.</p>
          {corrMatrix ? (
            <PlotlyChart
              data={[
                {
                  z: corrMatrix,
                  x: numericColumns,
                  y: numericColumns,
                  type: 'heatmap',
                  colorscale: 'RdBu',
                  zmin: -1,
                  zmax: 1,
                },
              ]}
              layout={{ margin: { t: 20, r: 20, b: 60, l: 90 } }}
              style={{ width: '100%', height: '300px' }}
            />
          ) : (
            <p>Need at least 2 numeric columns for correlation.</p>
          )}
        </div>
      </div>
    </div>
  );
}
