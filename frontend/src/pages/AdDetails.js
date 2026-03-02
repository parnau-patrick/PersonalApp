import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiEdit, FiTrash2 } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './AdDetails.css';

const AdDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchAd();
  }, [id]);

  const fetchAd = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/ads/${id}`);
      setAd(response.data);
      setFormData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching ad:', error);
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/ads/${id}`, formData);
      setAd(formData);
      setEditing(false);
    } catch (error) {
      console.error('Error updating ad:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Sigur vrei să ștergi această reclamă?')) {
      try {
        await axios.delete(`http://localhost:5000/api/ads/${id}`);
        navigate('/ads');
      } catch (error) {
        console.error('Error deleting ad:', error);
      }
    }
  };

  const handleMetricsUpdate = async () => {
    // Simulate random metrics update
    const newMetrics = {
      impressions: ad.metrics.impressions + Math.floor(Math.random() * 1000),
      clicks: ad.metrics.clicks + Math.floor(Math.random() * 50),
      conversions: ad.metrics.conversions + Math.floor(Math.random() * 5),
      spend: ad.metrics.spend + Math.floor(Math.random() * 50)
    };

    try {
      await axios.patch(`http://localhost:5000/api/ads/${id}/metrics`, newMetrics);
      fetchAd();
    } catch (error) {
      console.error('Error updating metrics:', error);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!ad) {
    return (
      <div className="card">
        <p>Reclama nu a fost găsită</p>
        <Link to="/ads" className="btn btn-primary">Înapoi la lista de reclame</Link>
      </div>
    );
  }

  // Mock performance data
  const performanceData = [
    { day: 'Lun', impressions: ad.metrics.impressions * 0.1, clicks: ad.metrics.clicks * 0.1 },
    { day: 'Mar', impressions: ad.metrics.impressions * 0.15, clicks: ad.metrics.clicks * 0.15 },
    { day: 'Mie', impressions: ad.metrics.impressions * 0.12, clicks: ad.metrics.clicks * 0.12 },
    { day: 'Joi', impressions: ad.metrics.impressions * 0.18, clicks: ad.metrics.clicks * 0.18 },
    { day: 'Vin', impressions: ad.metrics.impressions * 0.2, clicks: ad.metrics.clicks * 0.2 },
    { day: 'Sâm', impressions: ad.metrics.impressions * 0.15, clicks: ad.metrics.clicks * 0.15 },
    { day: 'Dum', impressions: ad.metrics.impressions * 0.1, clicks: ad.metrics.clicks * 0.1 }
  ];

  return (
    <div className="ad-details">
      <div className="details-header">
        <Link to="/ads" className="btn btn-outline">
          <FiArrowLeft /> Înapoi
        </Link>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => setEditing(!editing)}>
            <FiEdit /> {editing ? 'Anulează' : 'Editează'}
          </button>
          <button className="btn btn-danger" onClick={handleDelete}>
            <FiTrash2 /> Șterge
          </button>
        </div>
      </div>

      {editing ? (
        <div className="card">
          <h2 className="card-header">Editează Reclama</h2>
          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label className="form-label">Titlu</label>
              <input
                type="text"
                className="form-input"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Descriere</label>
              <textarea
                className="form-textarea"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Platformă</label>
                <select
                  className="form-select"
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  required
                >
                  <option value="Facebook">Facebook</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Google">Google</option>
                  <option value="TikTok">TikTok</option>
                  <option value="LinkedIn">LinkedIn</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  required
                >
                  <option value="active">Activ</option>
                  <option value="paused">Pauzat</option>
                  <option value="completed">Finalizat</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">Salvează Modificările</button>
          </form>
        </div>
      ) : (
        <>
          <div className="card">
            <div className="ad-info-header">
              <div>
                <h1>{ad.title}</h1>
                <span className={`badge badge-${ad.status}`}>{ad.status}</span>
              </div>
              <span className="badge badge-active">{ad.platform}</span>
            </div>
            
            {ad.description && <p className="ad-info-description">{ad.description}</p>}
            
            {ad.imageUrl && (
              <div className="ad-info-image">
                <img src={ad.imageUrl} alt={ad.title} />
              </div>
            )}

            {ad.targetUrl && (
              <div className="ad-info-link">
                <strong>URL Țintă:</strong>{' '}
                <a href={ad.targetUrl} target="_blank" rel="noopener noreferrer">
                  {ad.targetUrl}
                </a>
              </div>
            )}
          </div>

          <div className="metrics-section">
            <div className="card-header-with-action">
              <h2 className="card-header">Metrici de Performanță</h2>
              <button className="btn btn-secondary btn-sm" onClick={handleMetricsUpdate}>
                Actualizează Metrici
              </button>
            </div>
            
            <div className="metrics-grid-large">
              <div className="metric-card">
                <span className="metric-label">Impresii</span>
                <span className="metric-value-large">
                  {ad.metrics.impressions.toLocaleString()}
                </span>
              </div>
              
              <div className="metric-card">
                <span className="metric-label">Click-uri</span>
                <span className="metric-value-large">
                  {ad.metrics.clicks.toLocaleString()}
                </span>
              </div>
              
              <div className="metric-card">
                <span className="metric-label">CTR</span>
                <span className="metric-value-large">{ad.metrics.ctr}%</span>
              </div>
              
              <div className="metric-card">
                <span className="metric-label">CPC</span>
                <span className="metric-value-large">${ad.metrics.cpc}</span>
              </div>
              
              <div className="metric-card">
                <span className="metric-label">Conversii</span>
                <span className="metric-value-large">
                  {ad.metrics.conversions.toLocaleString()}
                </span>
              </div>
              
              <div className="metric-card">
                <span className="metric-label">Cheltuieli</span>
                <span className="metric-value-large">
                  ${ad.metrics.spend.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="card-header">Performanță Săptămânală</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="impressions" stroke="#1976d2" name="Impresii" />
                <Line type="monotone" dataKey="clicks" stroke="#388e3c" name="Click-uri" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default AdDetails;
