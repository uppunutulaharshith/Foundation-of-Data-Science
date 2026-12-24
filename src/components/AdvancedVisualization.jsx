import React from 'react';
import PlotlyChart from './PlotlyChart';

export default function AdvancedVisualization({ dataset }) {
  const hp = dataset.map((r) => r.Horsepower).filter((v) => typeof v === 'number');
  const mil = dataset.map((r) => r.Mileage_kmpl || 18);
  const price = dataset.map((r) => r.Price_USD || 25000);

  return (
    <div>
      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">3D Scatter Plot: Horsepower × Mileage × Price</h3>
          <PlotlyChart
            data={[
              {
                x: hp,
                y: mil,
                z: price,
                mode: 'markers',
                type: 'scatter3d',
                marker: { size: 6, color: price, colorscale: 'Viridis' },
              },
            ]}
            layout={{ margin: { t: 10, r: 10, b: 10, l: 10 }, scene: { xaxis: { title: 'HP' }, yaxis: { title: 'Mileage' }, zaxis: { title: 'Price (?)' } } }}
            style={{ width: '100%', height: '290px' }}
          />
        </div>

        <div className="card">
          <h3 className="card-title">Box Plot: Price Spread by Fuel Type</h3>
          <PlotlyChart
            data={['Petrol', 'Diesel', 'Hybrid', 'Electric'].map((f) => ({
              y: dataset.filter((r) => r.Fuel_Type === f).map((r) => r.Price_USD),
              type: 'box',
              name: f,
            }))}
            layout={{ margin: { t: 10, r: 10, b: 35, l: 55 } }}
            style={{ width: '100%', height: '290px' }}
          />
        </div>

        <div className="card">
          <h3 className="card-title">Histogram: Horsepower Distribution</h3>
          <PlotlyChart
            data={[{ x: hp, type: 'histogram', marker: { color: '#2563eb' } }]}
            layout={{ xaxis: { title: 'Horsepower' }, yaxis: { title: 'Count' }, margin: { t: 10, r: 10, b: 40, l: 45 } }}
            style={{ width: '100%', height: '250px' }}
          />
        </div>

        <div className="card">
          <h3 className="card-title">Geospatial Automobile Market Hubs</h3>
          <PlotlyChart
            data={[
              {
                type: 'scattergeo',
                mode: 'markers+text',
                lat: [35.01, 48.13, 37.38, 19.07, 42.33],
                lon: [137.15, 11.58, -122.08, 72.87, -83.04],
                text: ['Toyota City', 'Munich (BMW)', 'Silicon Valley (Tesla)', 'Mumbai (Tata)', 'Detroit (Ford)'],
                textposition: 'top center',
                marker: { size: 12, color: '#0f213d' },
              },
            ]}
            layout={{ geo: { projection: { type: 'natural earth' }, showland: true, landcolor: '#e2e8f0' }, margin: { t: 10, r: 10, b: 10, l: 10 } }}
            style={{ width: '100%', height: '250px' }}
          />
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">BI Reporting Architecture (Tableau & Power BI Style)</h3>
        <div className="grid-3">
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Tableau Visual Analytics</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>Interactive brand drill-downs, regional heatmaps, and executive storyboards.</p>
          </div>
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Power BI Dashboards</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>DAX price-per-horsepower KPIs, Power Query cleaning, and live fleet tracking.</p>
          </div>
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 10 }}>
            <strong>Plotly & WebGL</strong>
            <p style={{ fontSize: '0.82rem', color: '#475569' }}>Browser-native 3D scatter, box plots, and interactive hover tooltips.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
