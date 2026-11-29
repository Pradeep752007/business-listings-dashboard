import { useEffect, useState } from "react";
import {
  Building2,
  MapPin,
  Layers,
  Database,
  RefreshCw,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import ChartCard from "./components/ChartCard";

import {
  getSummary,
  getCities,
  getCategories,
  getSources,
  getListings,
} from "./services/api";

const COLORS = [
  "#6366f1",
  "#14b8a6",
  "#f59e0b",
  "#f472b6",
  "#60a5fa",
  "#a78bfa",
  "#34d399",
  "#fb7185",
  "#38bdf8",
  "#facc15",
];

function App() {
  const [summary, setSummary] = useState({});
  const [cities, setCities] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sources, setSources] = useState([]);
  const [listings, setListings] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const [
        summaryRes,
        citiesRes,
        categoriesRes,
        sourcesRes,
        listingsRes,
      ] = await Promise.all([
        getSummary(),
        getCities(),
        getCategories(),
        getSources(),
        getListings(0, 10),
      ]);

      setSummary(summaryRes.data);
      setCities(citiesRes.data);
      setCategories(categoriesRes.data);
      setSources(sourcesRes.data);
      setListings(listingsRes.data);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to fetch dashboard data. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Business Dashboard</h1>
            <p className="page-description">
              Insights and analytics across business listings.
            </p>
          </div>

          <button className="refresh-button" onClick={loadDashboard}>
            <RefreshCw size={16} />
            Refresh Data
          </button>
        </header>

        {error && <div className="error-box">{error}</div>}

        {loading ? (
          <div className="loading">Loading dashboard data...</div>
        ) : (
          <>
            <section className="stats-grid">
              <StatCard
                title="Total Listings"
                value={summary.total_listings}
                icon={<Building2 size={20} />}
                subtitle="Businesses in database"
              />

              <StatCard
                title="Cities"
                value={summary.total_cities}
                icon={<MapPin size={20} />}
                subtitle="Locations covered"
              />

              <StatCard
                title="Categories"
                value={summary.total_categories}
                icon={<Layers size={20} />}
                subtitle="Business segments"
              />

              <StatCard
                title="Sources"
                value={summary.total_sources}
                icon={<Database size={20} />}
                subtitle="Data source types"
              />
            </section>

            <section className="charts-grid">
              <ChartCard title="Business Listings by City">
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={cities}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="city"
                      angle={-25}
                      textAnchor="end"
                      interval={0}
                      height={75}
                    />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="count"
                      fill="#6366f1"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Listings by Category">
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart
                    data={categories}
                    layout="vertical"
                    margin={{ left: 20, right: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" />
                    <YAxis
                      type="category"
                      dataKey="category"
                      width={110}
                    />
                    <Tooltip />
                    <Bar
                      dataKey="count"
                      fill="#14b8a6"
                      radius={[0, 6, 6, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Listings by Source">
                <ResponsiveContainer width="100%" height={320}>
                  <PieChart>
                    <Pie
                      data={sources}
                      dataKey="count"
                      nameKey="source"
                      outerRadius={105}
                      innerRadius={55}
                      paddingAngle={3}
                      label
                    >
                      {sources.map((entry, index) => (
                        <Cell
                          key={entry.source}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="City Distribution">
                <ResponsiveContainer width="100%" height={320}>
                  <PieChart>
                    <Pie
                      data={cities}
                      dataKey="count"
                      nameKey="city"
                      outerRadius={105}
                      innerRadius={55}
                      paddingAngle={2}
                    >
                      {cities.map((entry, index) => (
                        <Cell
                          key={entry.city}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            </section>

            <section className="chart-card listings-card">
              <div className="chart-header">
                <h3>Recent Business Listings</h3>
                <span className="table-count">
                  Showing {listings.length} records
                </span>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Business</th>
                      <th>Category</th>
                      <th>City</th>
                      <th>Phone</th>
                      <th>Source</th>
                    </tr>
                  </thead>

                  <tbody>
                    {listings.map((item) => (
                      <tr key={item.id}>
                        <td className="business-name">
                          {item.business_name}
                        </td>
                        <td>{item.category}</td>
                        <td>{item.city}</td>
                        <td>{item.phone || "N/A"}</td>
                        <td>
                          <span className="source-badge">
                            {item.source || "Unknown"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;