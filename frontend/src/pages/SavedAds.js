import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiStar, FiTrash2, FiExternalLink, FiEdit3 } from 'react-icons/fi';
import './SavedAds.css';

const SavedAds = () => {
  const [savedAds, setSavedAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingNotes, setEditingNotes] = useState(null);
  const [notesText, setNotesText] = useState('');

  useEffect(() => {
    loadSavedAds();
  }, []);

  const loadSavedAds = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/adslibrary/saved');
      setSavedAds(response.data.ads);
    } catch (error) {
      console.error('Error loading saved ads:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveAd = async (adId) => {
    if (!window.confirm('Sigur vrei să elimini această reclamă din favorite?')) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/adslibrary/saved/${adId}`);
      setSavedAds(savedAds.filter(ad => ad.id !== adId));
    } catch (error) {
      console.error('Error removing ad:', error);
    }
  };

  const handleSaveNotes = async (adId) => {
    try {
      await axios.patch(`http://localhost:5000/api/adslibrary/saved/${adId}`, {
        notes: notesText
      });
      
      setSavedAds(savedAds.map(ad => 
        ad.id === adId ? { ...ad, notes: notesText } : ad
      ));
      
      setEditingNotes(null);
      setNotesText('');
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  };

  const startEditingNotes = (ad) => {
    setEditingNotes(ad.id);
    setNotesText(ad.notes || '');
  };

  const formatNumber = (num) => {
    if (typeof num === 'object' && num.lower_bound !== undefined) {
      return `${num.lower_bound.toLocaleString()} - ${num.upper_bound.toLocaleString()}`;
    }
    return num?.toLocaleString() || '0';
  };

  const formatSpend = (spend) => {
    if (typeof spend === 'object' && spend.lower_bound !== undefined) {
      return `$${spend.lower_bound.toLocaleString()} - $${spend.upper_bound.toLocaleString()}`;
    }
    return '$0';
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="saved-ads">
      <div className="saved-header">
        <h1>Reclamele Mele Salvate</h1>
        <p>{savedAds.length} reclame salvate</p>
      </div>

      {savedAds.length > 0 ? (
        <div className="saved-grid">
          {savedAds.map((ad) => (
            <div key={ad.id} className="saved-card">
              {ad.imageUrl && (
                <div className="saved-image">
                  <img src={ad.imageUrl} alt={ad.adCreativeLinkTitle} />
                  <div className="saved-badge">
                    <FiStar /> Salvat
                  </div>
                </div>
              )}

              <div className="saved-content">
                <div className="saved-header-card">
                  <div>
                    <h3>{ad.pageName}</h3>
                    <span className="industry-tag">{ad.industry}</span>
                  </div>
                  <button
                    className="btn-remove"
                    onClick={() => handleRemoveAd(ad.id)}
                    title="Elimină din favorite"
                  >
                    <FiTrash2 />
                  </button>
                </div>

                <h4 className="ad-title">{ad.adCreativeLinkTitle}</h4>
                <p className="ad-body">{ad.adCreativeBody}</p>

                <div className="ad-platforms">
                  {ad.publisherPlatform?.map((platform, idx) => (
                    <span key={idx} className="platform-badge">
                      {platform}
                    </span>
                  ))}
                  <span className="platform-badge">{ad.adType}</span>
                  {ad.callToAction && (
                    <span className="platform-badge cta-badge">{ad.callToAction}</span>
                  )}
                  {ad.callToAction && (
                    <span className="platform-badge cta-badge">{ad.callToAction}</span>
                  )}
                </div>

                <div className="ad-stats">
                  <div className="stat-item">
                    <span className="stat-label">Impresii</span>
                    <span className="stat-value">{formatNumber(ad.impressions)}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Cheltuieli</span>
                    <span className="stat-value">{formatSpend(ad.spend)}</span>
                  </div>
                </div>

                {/* Notes Section */}
                <div className="notes-section">
                  <div className="notes-header">
                    <label className="notes-label">Notițe personale:</label>
                    {editingNotes !== ad.id && (
                      <button
                        className="btn-edit-notes"
                        onClick={() => startEditingNotes(ad)}
                      >
                        <FiEdit3 /> Editează
                      </button>
                    )}
                  </div>
                  
                  {editingNotes === ad.id ? (
                    <div className="notes-edit">
                      <textarea
                        className="notes-textarea"
                        value={notesText}
                        onChange={(e) => setNotesText(e.target.value)}
                        placeholder="Adaugă notițe despre această reclamă..."
                        rows="3"
                      />
                      <div className="notes-actions">
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleSaveNotes(ad.id)}
                        >
                          Salvează
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setEditingNotes(null);
                            setNotesText('');
                          }}
                        >
                          Anulează
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="notes-display">
                      {ad.notes || 'Nicio notă adăugată'}
                    </p>
                  )}
                </div>

                <div className="saved-meta">
                  <span className="meta-item">
                    Salvat: {new Date(ad.savedAt).toLocaleDateString('ro-RO')}
                  </span>
                  {ad.adSnapshotUrl && (
                    <a
                      href={ad.adSnapshotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <FiExternalLink /> Vezi Original
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card empty-state-large">
          <FiStar size={48} />
          <h3>Nicio reclamă salvată</h3>
          <p>Explorează reclame și salvează-le aici pentru referință viitoare</p>
          <a href="/explore" className="btn btn-primary">
            Explorează Reclame
          </a>
        </div>
      )}
    </div>
  );
};

export default SavedAds;
