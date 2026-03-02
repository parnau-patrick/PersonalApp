import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { 
  FiEye, 
  FiMousePointer, 
  FiDollarSign, 
  FiTrendingUp 
} from 'react-icons/fi';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, perfRes] = await Promise.all([
        axios.get('http://localhost:5000/api/analytics/dashboard'),
        axios.get('http://localhost:5000/api/analytics/performance?period=7d')
      ]);
      
      setStats(statsRes.data);
      setPerformance(perfRes.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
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

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <Link to="/ads/create" className="btn btn-primary">
          Adaugă Reclamă
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e3f2fd' }}>
            <FiEye color="#1976d2" />
          </div>
          <div className="stat-content">
            <h3>Impresii Totale</h3>
            <p className="stat-value">
              {stats?.overview.totalImpressions.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f3e5f5' }}>
            <FiMousePointer color="#7b1fa2" />
          </div>
          <div className="stat-content">
            <h3>Click-uri Totale</h3>
            <p className="stat-value">
              {stats?.overview.totalClicks.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e8f5e9' }}>
            <FiDollarSign color="#388e3c" />
          </div>
          <div className="stat-content">
            <h3>Buget Cheltuit</h3>
            <p className="stat-value">
              ${stats?.overview.totalSpend.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fff3e0' }}>
            <FiTrendingUp color="#f57c00" />
          </div>
          <div className="stat-content">
            <h3>CTR Mediu</h3>
            <p className="stat-value">
              {stats?.overview.avgCTR}%
            </p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="card chart-card">
          <h2 className="card-header">Performanță în Ultimele 7 Zile</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="impressions" stroke="#1976d2" name="Impresii" />
              <Line type="monotone" dataKey="clicks" stroke="#388e3c" name="Click-uri" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card">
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
      </div>

      {/* Top Performing Ads */}
      <div className="card">
        <h2 className="card-header">Top Reclame Performante</h2>
        {stats?.topPerformingAds.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Titlu</th>
                <th>Platformă</th>
                <th>Impresii</th>
                <th>Click-uri</th>
                <th>CTR</th>
              </tr>
            </thead>
            <tbody>
              {stats.topPerformingAds.map((ad) => (
                <tr key={ad.id}>
                  <td>
                    <Link to={`/ads/${ad.id}`} className="ad-link">
                      {ad.title}
                    </Link>
                  </td>
                  <td>
                    <span className="badge badge-active">{ad.platform}</span>
                  </td>
                  <td>{ad.impressions.toLocaleString()}</td>
                  <td>{ad.clicks.toLocaleString()}</td>
                  <td>{ad.ctr}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="empty-state">Nu există reclame încă</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
