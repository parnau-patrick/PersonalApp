import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiSearch, FiFilter, FiTrendingUp, FiStar, FiExternalLink } from 'react-icons/fi';
import './ExploreAds.css';

const ExploreAds = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    adReachedCountries: 'ALL',
    adActiveStatus: 'ALL',
    adType: 'ALL',
    callToAction: 'ALL',
    publisherPlatform: ['facebook', 'instagram']
  });
  const [showFilters, setShowFilters] = useState(false);
  const [savedAdIds, setSavedAdIds] = useState(new Set());

  useEffect(() => {
    loadTrendingAds();
    loadSavedAds();
  }, []);

  const loadTrendingAds = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/adslibrary/trending');
      setAds(response.data.ads);
    } catch (error) {
      console.error('Error loading trending ads:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSavedAds = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/adslibrary/saved');
      const savedIds = new Set(response.data.ads.map(ad => ad.id));
      setSavedAdIds(savedIds);
    } catch (error) {
      console.error('Error loading saved ads:', error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/adslibrary/search', {
        searchTerm: searchTerm,
        ...filters,
        limit: 50
      });
      setAds(response.data.ads);
    } catch (error) {
      console.error('Error searching ads:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAd = async (ad) => {
    try {
      await axios.post('http://localhost:5000/api/adslibrary/save', { ad });
      setSavedAdIds(new Set([...savedAdIds, ad.id]));
    } catch (error) {
      console.error('Error saving ad:', error);
    }
  };

  const handleUnsaveAd = async (adId) => {
    try {
      await axios.delete(`http://localhost:5000/api/adslibrary/saved/${adId}`);
      const newSavedIds = new Set(savedAdIds);
      newSavedIds.delete(adId);
      setSavedAdIds(newSavedIds);
    } catch (error) {
      console.error('Error removing saved ad:', error);
    }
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

  return (
    <div className="explore-ads">
      <div className="explore-header">
        <div>
          <h1>Explorează Reclame</h1>
          <p>Descoperă ce reclame folosesc competitorii tăi</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card search-section">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <FiSearch className="search-icon" />
            <input
              type="text"
              className="search-input-large"
              placeholder="Caută reclame după keyword, brand, industrie..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Caută
            </button>
          </div>
        </form>

        <div className="search-actions">
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FiFilter /> Filtre {showFilters ? '▲' : '▼'}
          </button>
          <button 
            className="btn btn-outline btn-sm"
            onClick={loadTrendingAds}
          >
            <FiTrendingUp /> Trending
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="filters-section">
            <div className="filters-grid-large">
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={filters.adActiveStatus}
                  onChange={(e) => setFilters({ ...filters, adActiveStatus: e.target.value })}
                >
                  <option value="ALL">Toate</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Țară</label>
                <select
                  className="form-select"
                  value={filters.adReachedCountries}
                  onChange={(e) => setFilters({ ...filters, adReachedCountries: e.target.value })}
                >
                  <option value="ALL">Toate</option>
                  <option value="RO">🇷🇴 România</option>
                  <option value="US">🇺🇸 SUA</option>
                  <option value="UK">🇬🇧 UK</option>
                  <option value="DE">🇩🇪 Germania</option>
                  <option value="FR">🇫🇷 Franța</option>
                  <option value="ES">🇪🇸 Spania</option>
                  <option value="IT">🇮🇹 Italia</option>
                  <option value="BG">🇧🇬 Bulgaria</option>
                  <option value="HU">🇭🇺 Ungaria</option>
                  <option value="PL">🇵🇱 Polonia</option>
                  <option value="GR">🇬🇷 Grecia</option>
                  <option value="NL">🇳🇱 Olanda</option>
                  <option value="BE">🇧🇪 Belgia</option>
                  <option value="PT">🇵🇹 Portugalia</option>
                  <option value="AT">🇦🇹 Austria</option>
                  <option value="SE">🇸🇪 Suedia</option>
                  <option value="DK">🇩🇰 Danemarca</option>
                  <option value="NO">🇳🇴 Norvegia</option>
                  <option value="CA">🇨🇦 Canada</option>
                  <option value="AU">🇦🇺 Australia</option>
                  <option value="BR">🇧🇷 Brazilia</option>
                  <option value="MX">🇲🇽 Mexic</option>
                  <option value="IN">🇮🇳 India</option>
                  <option value="SG">🇸🇬 Singapore</option>
                  <option value="AE">🇦🇪 UAE</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Tip Reclamă</label>
                <select
                  className="form-select"
                  value={filters.adType}
                  onChange={(e) => setFilters({ ...filters, adType: e.target.value })}
                >
                  <option value="ALL">Toate</option>
                  <option value="Image">Imagine</option>
                  <option value="Video">Video</option>
                  <option value="Carousel">Carousel</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Buton CTA</label>
                <select
                  className="form-select"
                  value={filters.callToAction}
                  onChange={(e) => setFilters({ ...filters, callToAction: e.target.value })}
                >
                  <option value="ALL">Toate</option>
                  <option value="Shop Now">Shop Now</option>
                  <option value="Learn More">Learn More</option>
                  <option value="Sign Up">Sign Up</option>
                  <option value="Download">Download</option>
                  <option value="Get Started">Get Started</option>
                  <option value="Book Now">Book Now</option>
                  <option value="Subscribe">Subscribe</option>
                  <option value="Apply Now">Apply Now</option>
                  <option value="Contact Us">Contact Us</option>
                  <option value="Watch Now">Watch Now</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Se caută reclame...</p>
        </div>
      ) : (
        <>
          <div className="results-header">
            <h2>{ads.length} reclame găsite</h2>
          </div>

          <div className="explore-grid">
            {ads.map((ad) => (
              <div key={ad.id} className="explore-card">
                {ad.imageUrl && (
                  <div className="explore-image">
                    <img src={ad.imageUrl} alt={ad.adCreativeLinkTitle} />
                    <div className="image-overlay">
                      <span className={`status-badge ${ad.status?.toLowerCase()}`}>
                        {ad.status || 'ACTIVE'}
                      </span>
                    </div>
                  </div>
                )}

                <div className="explore-content">
                  <div className="explore-header-card">
                    <div className="advertiser-info">
                      <h3>{ad.pageName}</h3>
                      <span className="industry-tag">{ad.industry}</span>
                    </div>
                    <button
                      className={`btn-favorite ${savedAdIds.has(ad.id) ? 'saved' : ''}`}
                      onClick={() => savedAdIds.has(ad.id) ? handleUnsaveAd(ad.id) : handleSaveAd(ad)}
                      title={savedAdIds.has(ad.id) ? 'Salvat' : 'Salvează'}
                    >
                      <FiStar />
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

                  <div className="ad-meta">
                    <span className="meta-item">📍 {ad.region}</span>
                    <span className="meta-item">
                      {new Date(ad.adCreationTime).toLocaleDateString('ro-RO')}
                    </span>
                  </div>

                  <div className="card-actions">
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

          {ads.length === 0 && !loading && (
            <div className="card empty-state-large">
              <FiSearch size={48} />
              <h3>Începe să explorezi</h3>
              <p>Caută după keywords, brand-uri sau industrii pentru a găsi reclame</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ExploreAds;
