import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';
import './Analytics.css';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [performance, setPerformance] = useState([]);
  const [period, setPeriod] = useState('7d');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [period]);

  const fetchAnalytics = async () => {
    try {
      const [statsRes, perfRes] = await Promise.all([
        axios.get('http://localhost:5000/api/analytics/dashboard'),
        axios.get(`http://localhost:5000/api/analytics/performance?period=${period}`)
      ]);
      
      setStats(statsRes.data);
      setPerformance(perfRes.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  const COLORS = ['#1976d2', '#388e3c', '#f57c00', '#7b1fa2', '#c62828'];

  // Prepare platform data for pie chart
  const platformData = stats?.platformStats ? Object.keys(stats.platformStats).map((platform, index) => ({
    name: platform,
    value: stats.platformStats[platform].count,
    color: COLORS[index % COLORS.length]
  })) : [];

  return (
    <div className="analytics">
      <div className="analytics-header">
        <h1>Analytics</h1>
        <select 
          className="form-select period-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="7d">Ultimele 7 zile</option>
          <option value="30d">Ultimele 30 zile</option>
        </select>
      </div>

      {/* Overview Stats */}
      <div className="analytics-overview">
        <div className="card analytics-stat">
          <h3>Total Reclame</h3>
          <p className="stat-number">{stats?.overview.totalAds}</p>
          <span className="stat-label">
            {stats?.overview.activeAds} active
          </span>
        </div>

        <div className="card analytics-stat">
          <h3>Total Impresii</h3>
          <p className="stat-number">
            {stats?.overview.totalImpressions.toLocaleString()}
          </p>
        </div>

        <div className="card analytics-stat">
          <h3>Total Click-uri</h3>
          <p className="stat-number">
            {stats?.overview.totalClicks.toLocaleString()}
          </p>
        </div>

        <div className="card analytics-stat">
          <h3>Total Cheltuieli</h3>
          <p className="stat-number">
            ${stats?.overview.totalSpend.toLocaleString()}
          </p>
        </div>

        <div className="card analytics-stat">
          <h3>CTR Mediu</h3>
          <p className="stat-number">
            {stats?.overview.avgCTR}%
          </p>
        </div>

        <div className="card analytics-stat">
          <h3>CPC Mediu</h3>
          <p className="stat-number">
            ${stats?.overview.avgCPC}
          </p>
        </div>
      </div>

      {/* Performance Charts */}
      <div className="charts-container">
        <div className="card chart-full">
          <h2 className="card-header">Performanță în Timp</h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={performance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="impressions" 
                stroke="#1976d2" 
                strokeWidth={2}
                name="Impresii" 
              />
              <Line 
                type="monotone" 
                dataKey="clicks" 
                stroke="#388e3c" 
                strokeWidth={2}
                name="Click-uri" 
              />
              <Line 
                type="monotone" 
                dataKey="conversions" 
                stroke="#f57c00" 
                strokeWidth={2}
                name="Conversii" 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-row">
          <div className="card chart-half">
            <h2 className="card-header">Cheltuieli vs Conversii</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="spend" fill="#f57c00" name="Cheltuieli ($)" />
                <Bar dataKey="conversions" fill="#7b1fa2" name="Conversii" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card chart-half">
            <h2 className="card-header">Distribuție pe Platforme</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Platform Stats Table */}
      <div className="card">
        <h2 className="card-header">Statistici pe Platforme</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Platformă</th>
              <th>Nr. Reclame</th>
              <th>Impresii</th>
              <th>Click-uri</th>
              <th>Cheltuieli</th>
            </tr>
          </thead>
          <tbody>
            {stats?.platformStats && Object.keys(stats.platformStats).map((platform) => {
              const data = stats.platformStats[platform];
              return (
                <tr key={platform}>
                  <td><strong>{platform}</strong></td>
                  <td>{data.count}</td>
                  <td>{data.impressions.toLocaleString()}</td>
                  <td>{data.clicks.toLocaleString()}</td>
                  <td>${data.spend.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;
