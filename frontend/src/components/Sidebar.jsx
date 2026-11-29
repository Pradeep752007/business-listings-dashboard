import {
  LayoutDashboard,
  Building2,
  ChartColumn,
  Database,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">B</div>
        <div>
          <h2>BizScope</h2>
          <p>Business Intelligence</p>
        </div>
      </div>

      <div className="nav-label">MENU</div>

      <div className="nav-item active">
        <LayoutDashboard size={18} />
        Dashboard
      </div>

      <div className="nav-item">
        <Building2 size={18} />
        Business Listings
      </div>

      <div className="nav-item">
        <ChartColumn size={18} />
        Analytics
      </div>

      <div className="nav-item">
        <Database size={18} />
        Data Sources
      </div>

      <div className="sidebar-bottom">
        <div className="status-dot"></div>
        API Connected
      </div>
    </aside>
  );
}