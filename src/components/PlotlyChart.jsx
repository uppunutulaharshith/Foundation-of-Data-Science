import React, { useEffect, useRef } from 'react';
import Plotly from 'plotly.js-dist-min';

export default function PlotlyChart({ data, layout = {}, config = {}, style = { width: '100%', height: '360px' } }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mergedLayout = {
      autosize: true,
      margin: { t: 40, r: 24, b: 44, l: 50 },
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
      font: { family: 'Inter, sans-serif', color: '#1e293b', size: 12 },
      ...layout,
    };

    const mergedConfig = {
      responsive: true,
      displayModeBar: true,
      displaylogo: false,
      ...config,
    };

    Plotly.newPlot(el, data, mergedLayout, mergedConfig);

    const handleResize = () => {
      if (el) Plotly.Plots.resize(el);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      Plotly.purge(el);
    };
  }, [data, layout, config]);

  return <div ref={containerRef} style={style} />;
}
