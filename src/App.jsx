import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import OverviewPage from './components/OverviewPage';
import CarMarketAnalysis from './components/CarMarketAnalysis';
import DataManagement from './components/DataManagement';
import DataPreprocessing from './components/DataPreprocessing';
import StatisticalAnalytics from './components/StatisticalAnalytics';
import FeatureEngineering from './components/FeatureEngineering';
import CarPricePrediction from './components/CarPricePrediction';
import CarClassification from './components/CarClassification';
import CarClustering from './components/CarClustering';
import ModelEvaluation from './components/ModelEvaluation';
import CarRecommendation from './components/CarRecommendation';
import AdvancedVisualization from './components/AdvancedVisualization';
import DataEthics from './components/DataEthics';
import BusinessInsights from './components/BusinessInsights';
import { SAMPLE_AUTO_DATA } from './data/autoData';

export default function App() {
  const [activePage, setActivePage] = useState('overview');
  const [dataset, setDataset] = useState(SAMPLE_AUTO_DATA);
  const [datasetName, setDatasetName] = useState('Sample Automobile Demonstration Dataset');

  const renderPage = () => {
    switch (activePage) {
      case 'overview': return <OverviewPage dataset={dataset} datasetName={datasetName} />;
      case 'market': return <CarMarketAnalysis dataset={dataset} />;
      case 'management': return <DataManagement dataset={dataset} setDataset={setDataset} datasetName={datasetName} setDatasetName={setDatasetName} />;
      case 'preprocessing': return <DataPreprocessing dataset={dataset} setDataset={setDataset} />;
      case 'analytics': return <StatisticalAnalytics dataset={dataset} />;
      case 'features': return <FeatureEngineering />;
      case 'prediction': return <CarPricePrediction dataset={dataset} />;
      case 'classification': return <CarClassification dataset={dataset} />;
      case 'clustering': return <CarClustering dataset={dataset} />;
      case 'evaluation': return <ModelEvaluation dataset={dataset} />;
      case 'recommendation': return <CarRecommendation dataset={dataset} />;
      case 'visualization': return <AdvancedVisualization dataset={dataset} />;
      case 'ethics': return <DataEthics />;
      case 'insights': return <BusinessInsights dataset={dataset} />;
      default: return <OverviewPage dataset={dataset} datasetName={datasetName} />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-title">
            <h1>SMART AUTO ANALYTICS</h1>
            <p>Intelligent Automobile Data Science &amp; Market Insights</p>
          </div>
        </header>

        <main className="content-area">{renderPage()}</main>
      </div>
    </div>
  );
}
