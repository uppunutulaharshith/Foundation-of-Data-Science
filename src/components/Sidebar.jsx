import React from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Database,
  SlidersHorizontal,
  BarChart3,
  Layers,
  DollarSign,
  Tags,
  Boxes,
  CheckSquare,
  Sparkles,
  PieChart,
  ShieldCheck,
  Briefcase,
  Car,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'market', label: 'Car Market Analysis', icon: TrendingUp },
  { id: 'management', label: 'Data Management', icon: Database },
  { id: 'preprocessing', label: 'Data Preprocessing', icon: SlidersHorizontal },
  { id: 'analytics', label: 'Statistical Analytics', icon: BarChart3 },
  { id: 'features', label: 'Feature Engineering', icon: Layers },
  { id: 'prediction', label: 'Car Price Prediction', icon: DollarSign },
  { id: 'classification', label: 'Car Classification', icon: Tags },
  { id: 'clustering', label: 'Car Clustering', icon: Boxes },
  { id: 'evaluation', label: 'Model Evaluation', icon: CheckSquare },
  { id: 'recommendation', label: 'Car Recommendation', icon: Sparkles },
  { id: 'visualization', label: 'Advanced Visualization', icon: PieChart },
  { id: 'ethics', label: 'Data Ethics', icon: ShieldCheck },
  { id: 'insights', label: 'Business Insights', icon: Briefcase },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Car size={20} color="#38bdf8" />
          <div className="sidebar-brand">SMART AUTO ANALYTICS</div>
        </div>
        <div className="sidebar-sub">Automobile Data Science & BI</div>
      </div>

      <nav className="sidebar-nav" style={{ paddingTop: 10 }}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
              style={
                isActive
                  ? {
                      backgroundColor: '#1e3a5f',
                      color: '#ffffff',
                      fontWeight: 600,
                      borderLeft: '4px solid #38bdf8',
                    }
                  : undefined
              }
            >
              <Icon size={15} style={{ flexShrink: 0, color: isActive ? '#38bdf8' : undefined }} />
              <span>{item.label}</span>
            </button>
          );
        })}

      </nav>
    </aside>
  );
}
