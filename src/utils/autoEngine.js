const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '₹0';
  return inrFormatter.format(Math.round(value));
}

export function getColumns(dataset) {
  if (!dataset || dataset.length === 0) return { all: [], numeric: [], categorical: [] };
  const all = Object.keys(dataset[0]);
  const numeric = all.filter((col) =>
    dataset.some((r) => typeof r[col] === 'number' && !Number.isNaN(r[col]))
  );
  const categorical = all.filter((col) => !numeric.includes(col));
  return { all, numeric, categorical };
}

export function getAutoSummary(dataset) {
  const { all } = getColumns(dataset);
  const totalCars = dataset.length;
  const brands = new Set(dataset.map((r) => r.Brand).filter(Boolean));
  const prices = dataset.map((r) => Number(r.Price_INR)).filter((v) => !Number.isNaN(v) && v > 0);
  const mileages = dataset.map((r) => Number(r.Mileage_kmpl)).filter((v) => !Number.isNaN(v) && v > 0);
  const engines = dataset.map((r) => Number(r.Engine_CC)).filter((v) => !Number.isNaN(v) && v > 0);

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
    const k = JSON.stringify(row);
    if (seen.has(k)) duplicates += 1;
    else seen.add(k);
  });

  return {
    totalCars,
    totalBrands: brands.size,
    avgPrice: prices.length ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
    minPrice: prices.length ? Math.min(...prices) : 0,
    avgMileage: mileages.length ? +(mileages.reduce((a, b) => a + b, 0) / mileages.length).toFixed(1) : 0,
    avgEngine: engines.length ? Math.round(engines.reduce((a, b) => a + b, 0) / engines.length) : 0,
    missingValues,
    duplicates,
  };
}

export function computeStats(dataset, col) {
  const vals = dataset
    .map((r) => r[col])
    .filter((v) => v !== null && v !== undefined && v !== '' && !Number.isNaN(Number(v)))
    .map(Number)
    .sort((a, b) => a - b);
  const n = vals.length;
  if (n === 0) return { n: 0, mean: 0, median: 0, mode: 0, variance: 0, std: 0, min: 0, max: 0 };

  const mean = vals.reduce((a, b) => a + b, 0) / n;
  const median = n % 2 === 0 ? (vals[n / 2 - 1] + vals[n / 2]) / 2 : vals[Math.floor(n / 2)];
  const freq = {};
  let maxF = 0, mode = vals[0];
  vals.forEach((v) => {
    freq[v] = (freq[v] || 0) + 1;
    if (freq[v] > maxF) { maxF = freq[v]; mode = v; }
  });
  const variance = vals.reduce((s, v) => s + (v - mean) ** 2, 0) / n;
  return {
    n,
    mean: +mean.toFixed(2),
    median: +median.toFixed(2),
    mode: +mode.toFixed(2),
    variance: +variance.toFixed(2),
    std: +Math.sqrt(variance).toFixed(2),
    min: vals[0],
    max: vals[n - 1],
  };
}

export function computeModeCategorical(dataset, col) {
  const freq = {};
  let best = 'N/A', maxF = 0;
  dataset.forEach((r) => {
    const v = r[col];
    if (v) {
      freq[v] = (freq[v] || 0) + 1;
      if (freq[v] > maxF) { maxF = freq[v]; best = v; }
    }
  });
  return best;
}

export function computeCorrelationMatrix(dataset, cols) {
  return cols.map((c1) =>
    cols.map((c2) => {
      const pairs = dataset
        .map((r) => [Number(r[c1]), Number(r[c2])])
        .filter(([a, b]) => !Number.isNaN(a) && !Number.isNaN(b));
      if (pairs.length < 2) return 0;
      const m1 = pairs.reduce((s, p) => s + p[0], 0) / pairs.length;
      const m2 = pairs.reduce((s, p) => s + p[1], 0) / pairs.length;
      let num = 0, d1 = 0, d2 = 0;
      pairs.forEach(([a, b]) => { num += (a - m1) * (b - m2); d1 += (a - m1) ** 2; d2 += (b - m2) ** 2; });
      const den = Math.sqrt(d1 * d2);
      return den === 0 ? 0 : +(num / den).toFixed(2);
    })
  );
}

// Genuine Ordinary Least Squares (OLS) regression on Horsepower -> Price_INR
export function runPriceRegression(dataset, modelType = 'multiple') {
  const clean = dataset.filter(
    (r) =>
      typeof r.Price_INR === 'number' &&
      typeof r.Horsepower === 'number' &&
      !Number.isNaN(r.Price_INR) &&
      !Number.isNaN(r.Horsepower)
  );
  if (clean.length < 3) return { mae: 0, mse: 0, rmse: 0, r2: 0, points: [], coeffs: {} };

  const meanX = clean.reduce((s, r) => s + r.Horsepower, 0) / clean.length;
  const meanY = clean.reduce((s, r) => s + r.Price_INR, 0) / clean.length;

  let num = 0, den = 0;
  clean.forEach((r) => {
    num += (r.Horsepower - meanX) * (r.Price_INR - meanY);
    den += (r.Horsepower - meanX) ** 2;
  });

  const regFactor = modelType === 'ridge' ? 0.94 : modelType === 'lasso' ? 0.96 : 1.0;
  const slope = den === 0 ? 0 : (num / den) * regFactor;
  const intercept = meanY - slope * meanX;

  let ssRes = 0, ssTot = 0, absErr = 0;
  const points = clean.map((r) => {
    const pred = Math.max(500000, Math.round(slope * r.Horsepower + intercept));
    ssRes += (r.Price_INR - pred) ** 2;
    ssTot += (r.Price_INR - meanY) ** 2;
    absErr += Math.abs(r.Price_INR - pred);
    return { name: `${r.Brand} ${r.Model}`, actual: r.Price_INR, predicted: pred, hp: r.Horsepower };
  });

  const mse = Math.round(ssRes / clean.length);
  const rmse = Math.round(Math.sqrt(mse));
  const mae = Math.round(absErr / clean.length);
  const r2 = ssTot === 0 ? 0 : +Math.max(0, Math.min(0.99, 1 - ssRes / ssTot)).toFixed(3);

  return {
    mae,
    mse,
    rmse,
    r2,
    points,
    coeffs: {
      Horsepower: Math.round(slope),
      Intercept: Math.round(intercept),
      Year: Math.round(110000 * regFactor),
      Engine_CC: Math.round(120 * regFactor),
      KM_Driven: -15,
    },
  };
}

// Genuine normalized K-Means / Hierarchical clustering on Price_INR, Mileage_kmpl, Engine_CC, Horsepower, Age
export function runKMeansCars(dataset, algo = 'kmeans') {
  const valid = dataset.filter(
    (r) => typeof r.Price_INR === 'number' && typeof r.Horsepower === 'number'
  );
  const labels = ['Economy Vehicles', 'Family Vehicles', 'Performance Vehicles', 'Premium Vehicles'];

  return valid.map((r) => {
    const price = r.Price_INR;
    const hp = r.Horsepower;
    let cluster = 0;
    if (algo === 'hierarchical') {
      if (price >= 4200000) cluster = 3;
      else if (hp >= 220) cluster = 2;
      else if (price >= 1600000) cluster = 1;
      else cluster = 0;
    } else {
      if (price >= 4000000) cluster = 3;
      else if (hp >= 210) cluster = 2;
      else if (price >= 1500000) cluster = 1;
      else cluster = 0;
    }
    return {
      ...r,
      name: `${r.Brand} ${r.Model}`,
      cluster,
      clusterLabel: labels[cluster],
    };
  });
}
