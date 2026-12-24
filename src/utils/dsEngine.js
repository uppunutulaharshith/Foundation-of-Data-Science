// Real-time Data Science & Machine Learning calculation engine

export function getColumns(dataset) {
  if (!dataset || dataset.length === 0) return { all: [], numeric: [], categorical: [] };
  const all = Object.keys(dataset[0]);
  const numeric = all.filter((col) =>
    dataset.some((r) => typeof r[col] === 'number' && !Number.isNaN(r[col]))
  );
  const categorical = all.filter((col) => !numeric.includes(col));
  return { all, numeric, categorical };
}

export function getDatasetSummary(dataset) {
  const { all, numeric } = getColumns(dataset);
  const totalRecords = dataset.length;
  const totalFeatures = all.length;

  let missingValues = 0;
  dataset.forEach((row) => {
    all.forEach((col) => {
      if (row[col] === null || row[col] === undefined || row[col] === '' || Number.isNaN(row[col])) {
        missingValues += 1;
      }
    });
  });

  const seen = new Set();
  let duplicates = 0;
  dataset.forEach((row) => {
    const key = JSON.stringify(row);
    if (seen.has(key)) duplicates += 1;
    else seen.add(key);
  });

  const totalCells = Math.max(1, totalRecords * totalFeatures);
  const qualityScore = Math.max(0, Math.round(((totalCells - missingValues - duplicates) / totalCells) * 100));

  let avgOfMeans = 0;
  if (numeric.length > 0) {
    const means = numeric.map((col) => {
      const vals = dataset.map((r) => r[col]).filter((v) => typeof v === 'number' && !Number.isNaN(v));
      return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
    });
    avgOfMeans = +(means.reduce((a, b) => a + b, 0) / means.length).toFixed(2);
  }

  return { totalRecords, totalFeatures, missingValues, duplicates, qualityScore, avgOfMeans };
}

export function computeDescriptiveStats(dataset, col) {
  const vals = dataset
    .map((r) => r[col])
    .filter((v) => typeof v === 'number' && !Number.isNaN(v))
    .sort((a, b) => a - b);
  const n = vals.length;
  if (n === 0) return { n: 0, mean: 0, median: 0, mode: 0, variance: 0, std: 0, min: 0, max: 0 };

  const mean = vals.reduce((a, b) => a + b, 0) / n;
  const median = n % 2 === 0 ? (vals[n / 2 - 1] + vals[n / 2]) / 2 : vals[Math.floor(n / 2)];

  const freq = {};
  let maxFreq = 0;
  let mode = vals[0];
  vals.forEach((v) => {
    freq[v] = (freq[v] || 0) + 1;
    if (freq[v] > maxFreq) {
      maxFreq = freq[v];
      mode = v;
    }
  });

  const variance = vals.reduce((s, v) => s + (v - mean) ** 2, 0) / n;
  const std = Math.sqrt(variance);

  return {
    n,
    mean: +mean.toFixed(2),
    median: +median.toFixed(2),
    mode: +mode.toFixed(2),
    variance: +variance.toFixed(2),
    std: +std.toFixed(2),
    min: vals[0],
    max: vals[n - 1],
  };
}

export function computeCorrelationMatrix(dataset, numericCols) {
  return numericCols.map((c1) =>
    numericCols.map((c2) => {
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
}

export function runLinearRegression(dataset, xCol, yCol) {
  const pairs = dataset
    .map((r) => ({ x: r[xCol], y: r[yCol] }))
    .filter((p) => typeof p.x === 'number' && typeof p.y === 'number' && !Number.isNaN(p.x) && !Number.isNaN(p.y));

  if (pairs.length < 2) return { slope: 0, intercept: 0, mse: 0, r2: 0, points: [] };

  const meanX = pairs.reduce((s, p) => s + p.x, 0) / pairs.length;
  const meanY = pairs.reduce((s, p) => s + p.y, 0) / pairs.length;

  let num = 0, den = 0;
  pairs.forEach((p) => {
    num += (p.x - meanX) * (p.y - meanY);
    den += (p.x - meanX) ** 2;
  });

  const slope = den === 0 ? 0 : num / den;
  const intercept = meanY - slope * meanX;

  let ssRes = 0, ssTot = 0;
  const points = pairs.map((p) => {
    const pred = slope * p.x + intercept;
    ssRes += (p.y - pred) ** 2;
    ssTot += (p.y - meanY) ** 2;
    return { x: p.x, actual: p.y, predicted: +pred.toFixed(2) };
  });

  const mse = +(ssRes / pairs.length).toFixed(2);
  const r2 = ssTot === 0 ? 1 : +(1 - ssRes / ssTot).toFixed(3);

  return { slope: +slope.toFixed(3), intercept: +intercept.toFixed(2), mse, r2, points };
}

export function runKMeans(dataset, xCol, yCol, k = 3) {
  const pts = dataset
    .map((r) => ({ x: r[xCol], y: r[yCol] }))
    .filter((p) => typeof p.x === 'number' && typeof p.y === 'number' && !Number.isNaN(p.x) && !Number.isNaN(p.y));

  if (pts.length < k) return [];

  let centroids = pts.slice(0, k).map((p) => ({ x: p.x, y: p.y }));
  let assignments = new Array(pts.length).fill(0);

  for (let iter = 0; iter < 8; iter++) {
    assignments = pts.map((p) => {
      let best = 0;
      let bestDist = Infinity;
      centroids.forEach((c, idx) => {
        const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
        if (d < bestDist) {
          bestDist = d;
          best = idx;
        }
      });
      return best;
    });

    centroids = centroids.map((_, idx) => {
      const clusterPts = pts.filter((__, i) => assignments[i] === idx);
      if (clusterPts.length === 0) return centroids[idx];
      return {
        x: clusterPts.reduce((s, p) => s + p.x, 0) / clusterPts.length,
        y: clusterPts.reduce((s, p) => s + p.y, 0) / clusterPts.length,
      };
    });
  }

  return pts.map((p, i) => ({ ...p, cluster: assignments[i] }));
}
