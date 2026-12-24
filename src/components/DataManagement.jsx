import React, { useMemo, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { getColumns, formatINR } from '../utils/autoEngine';

export default function DataManagement({ dataset }) {
  const [filterText, setFilterText] = useState('');
  const [sortCol, setSortCol] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [groupCol, setGroupCol] = useState('Brand');

  const { all, numeric } = useMemo(() => getColumns(dataset), [dataset]);

  const filteredAndSorted = useMemo(() => {
    let rows = dataset;
    if (filterText.trim()) {
      const q = filterText.toLowerCase();
      rows = rows.filter((r) => Object.values(r).some((v) => String(v ?? '').toLowerCase().includes(q)));
    }
    if (sortCol) {
      rows = [...rows].sort((a, b) => {
        const va = a[sortCol], vb = b[sortCol];
        if (va == null) return 1;
        if (vb == null) return -1;
        if (typeof va === 'number' && typeof vb === 'number') return sortAsc ? va - vb : vb - va;
        return sortAsc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
      });
    }
    return rows;
  }, [dataset, filterText, sortCol, sortAsc]);

  const grouped = useMemo(() => {
    const map = {};
    dataset.forEach((r) => {
      const k = String(r[groupCol] ?? 'Unknown');
      if (!map[k]) map[k] = { key: k, count: 0, priceSum: 0, valid: 0 };
      map[k].count += 1;
      if (typeof r.Price_INR === 'number') { map[k].priceSum += r.Price_INR; map[k].valid += 1; }
    });
    return Object.values(map).map((g) => ({
      group: g.key,
      count: g.count,
      avgPrice: g.valid ? formatINR(g.priceSum / g.valid) : 'N/A',
    }));
  }, [dataset, groupCol]);

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <span className="badge" style={{ marginBottom: 6 }}>BUILT-IN AUTOMOBILE DATASET</span>
            <h2 className="card-title" style={{ marginBottom: 2 }}>Automobile Dataset Explorer ({filteredAndSorted.length} vehicles)</h2>
          </div>
          <input type="text" placeholder="Search brand, model, fuel..." value={filterText} onChange={(e) => setFilterText(e.target.value)} style={{ width: 250 }} />
        </div>
        <div className="table-wrap" style={{ maxHeight: 310 }}>
          <table>
            <thead>
              <tr>
                {all.map((col) => (
                  <th key={col} onClick={() => { setSortCol(col); setSortAsc(sortCol === col ? !sortAsc : true); }} style={{ cursor: 'pointer' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>{col} <ArrowUpDown size={12} /></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredAndSorted.map((row, i) => (
                <tr key={i}>
                  {all.map((col) => (
                    <td key={col}>
                      {row[col] === null || row[col] === undefined || Number.isNaN(row[col]) ? (
                        <span style={{ color: '#f43f5e', fontWeight: 700 }}>NULL</span>
                      ) : col === 'Price_INR' ? (
                        formatINR(row[col])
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
          <h3 className="card-title">Numerical vs Categorical Columns</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Column</th><th>Detected Type</th></tr></thead>
              <tbody>
                {all.map((c) => (
                  <tr key={c}>
                    <td style={{ fontWeight: 600 }}>{c}</td>
                    <td><span className="badge">{numeric.includes(c) ? 'Numerical' : 'Categorical'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <h3 className="card-title" style={{ marginBottom: 0 }}>GroupBy &amp; Average Price</h3>
            <select value={groupCol} onChange={(e) => setGroupCol(e.target.value)}>
              <option value="Brand">Group by: Brand</option>
              <option value="Fuel_Type">Group by: Fuel_Type</option>
              <option value="Body_Type">Group by: Body_Type</option>
            </select>
          </div>
          <div className="table-wrap" style={{ maxHeight: 280 }}>
            <table>
              <thead><tr><th>{groupCol}</th><th>Cars</th><th>Avg Price (INR)</th></tr></thead>
              <tbody>
                {grouped.map((g) => (
                  <tr key={g.group}><td style={{ fontWeight: 600 }}>{g.group}</td><td>{g.count}</td><td>{g.avgPrice}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
