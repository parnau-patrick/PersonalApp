import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FiSearch, FiFilter, FiEye, FiEdit, FiTrash2 } from 'react-icons/fi';
import './AdsList.css';

const AdsList = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchAds();
  }, [platformFilter, statusFilter, searchTerm]);

  const fetchAds = async () => {
    try {
      const params = {};
      if (platformFilter) params.platform = platformFilter;
      if (statusFilter) params.status = statusFilter;
      if (searchTerm) params.search = searchTerm;
      
      const response = await axios.get('http://localhost:5000/api/ads', { params });
      setAds(response.data.ads);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching ads:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Sigur vrei să ștergi această reclamă?')) {
      try {
        await axios.delete(`http://localhost:5000/api/ads/${id}`);
        fetchAds();
      } catch (error) {
        console.error('Error deleting ad:', error);
      }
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
    <div className="ads-list">
      <div className="ads-header">
        <h1>Reclamele Mele</h1>
        <Link to="/ads/create" className="btn btn-primary">
          Adaugă Reclamă Nouă
        </Link>
      </div>

      {/* Filters */}
      <div className="card filters-card">
        <div className="filters-grid">
          <div className="search-box">
            <FiSearch />
            <input
              type="text"
              placeholder="Caută reclame..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
          >
            <option value="">Toate platformele</option>
            <option value="Facebook">Facebook</option>
            <option value="Instagram">Instagram</option>
            <option value="Google">Google</option>
            <option value="TikTok">TikTok</option>
            <option value="LinkedIn">LinkedIn</option>
          </select>

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Toate statusurile</option>
            <option value="active">Activ</option>
            <option value="paused">Pauzat</option>
            <option value="completed">Finalizat</option>
          </select>
        </div>
      </div>

      {/* Ads Grid */}
      {ads.length > 0 ? (
        <div className="ads-grid">
          {ads.map((ad) => (
            <div key={ad.id} className="ad-card">
              {ad.imageUrl && (
                <div className="ad-image">
                  <img src={ad.imageUrl} alt={ad.title} />
                </div>
              )}
              
              <div className="ad-content">
                <div className="ad-header-card">
                  <h3>{ad.title}</h3>
                  <span className={`badge badge-${ad.status}`}>
                    {ad.status}
                  </span>
                </div>
                
                <p className="ad-description">{ad.description}</p>
                
                <div className="ad-platform">
                  <span className="badge badge-active">{ad.platform}</span>
                </div>

                <div className="ad-metrics">
                  <div className="metric">
                    <span className="metric-label">Impresii</span>
                    <span className="metric-value">
                      {ad.metrics.impressions.toLocaleString()}
                    </span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Click-uri</span>
                    <span className="metric-value">
                      {ad.metrics.clicks.toLocaleString()}
                    </span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">CTR</span>
                    <span className="metric-value">{ad.metrics.ctr}%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Cheltuieli</span>
                    <span className="metric-value">${ad.metrics.spend}</span>
                  </div>
                </div>

                <div className="ad-actions">
                  <Link to={`/ads/${ad.id}`} className="btn btn-outline btn-sm">
                    <FiEye /> Detalii
                  </Link>
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(ad.id)}
                  >
                    <FiTrash2 /> Șterge
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <p className="empty-state">
            Nu s-au găsit reclame. <Link to="/ads/create">Creează prima reclamă</Link>
          </p>
        </div>
      )}
    </div>
  );
};

export default AdsList;
