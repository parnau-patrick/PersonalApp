import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import './CreateAd.css';

const CreateAd = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    platform: 'Facebook',
    targetUrl: '',
    imageUrl: '',
    budget: 0,
    targeting: {
      age: '',
      gender: '',
      location: '',
      interests: ''
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('targeting.')) {
      const targetingField = name.split('.')[1];
      setFormData({
        ...formData,
        targeting: {
          ...formData.targeting,
          [targetingField]: value
        }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post('http://localhost:5000/api/ads', formData);
      navigate('/ads');
    } catch (error) {
      setError(error.response?.data?.message || 'A apărut o eroare');
      setLoading(false);
    }
  };

  return (
    <div className="create-ad">
      <div className="create-header">
        <Link to="/ads" className="btn btn-outline">
          <FiArrowLeft /> Înapoi
        </Link>
        <h1>Adaugă Reclamă Nouă</h1>
      </div>

      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="create-form">
          <div className="form-section">
            <h2>Informații de Bază</h2>
            
            <div className="form-group">
              <label className="form-label">Titlu *</label>
              <input
                type="text"
                name="title"
                className="form-input"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Titlul reclamei"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Descriere</label>
              <textarea
                name="description"
                className="form-textarea"
                value={formData.description}
                onChange={handleChange}
                placeholder="Descrierea reclamei"
                rows="4"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Platformă *</label>
                <select
                  name="platform"
                  className="form-select"
                  value={formData.platform}
                  onChange={handleChange}
                  required
                >
                  <option value="Facebook">Facebook</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Google">Google</option>
                  <option value="TikTok">TikTok</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="Twitter">Twitter</option>
                  <option value="YouTube">YouTube</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Buget ($)</label>
                <input
                  type="number"
                  name="budget"
                  className="form-input"
                  value={formData.budget}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">URL Țintă</label>
              <input
                type="url"
                name="targetUrl"
                className="form-input"
                value={formData.targetUrl}
                onChange={handleChange}
                placeholder="https://example.com"
              />
            </div>

            <div className="form-group">
              <label className="form-label">URL Imagine</label>
              <input
                type="url"
                name="imageUrl"
                className="form-input"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
              />
              {formData.imageUrl && (
                <div className="image-preview">
                  <img src={formData.imageUrl} alt="Preview" />
                </div>
              )}
            </div>
          </div>

          <div className="form-section">
            <h2>Targeting</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Vârstă</label>
                <input
                  type="text"
                  name="targeting.age"
                  className="form-input"
                  value={formData.targeting.age}
                  onChange={handleChange}
                  placeholder="18-65"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Gen</label>
                <select
                  name="targeting.gender"
                  className="form-select"
                  value={formData.targeting.gender}
                  onChange={handleChange}
                >
                  <option value="">Toate</option>
                  <option value="male">Masculin</option>
                  <option value="female">Feminin</option>
                  <option value="other">Altele</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Locație</label>
              <input
                type="text"
                name="targeting.location"
                className="form-input"
                value={formData.targeting.location}
                onChange={handleChange}
                placeholder="România, București"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Interese</label>
              <input
                type="text"
                name="targeting.interests"
                className="form-input"
                value={formData.targeting.interests}
                onChange={handleChange}
                placeholder="Tehnologie, Marketing, etc."
              />
            </div>
          </div>

          <div className="form-actions">
            <Link to="/ads" className="btn btn-secondary">
              Anulează
            </Link>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Se creează...' : 'Creează Reclama'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAd;
