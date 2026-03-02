const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { authenticateToken } = require('../middleware/auth');
const { getAds, saveAds } = require('../utils/storage');

// Get all ads with filters
router.get('/', authenticateToken, (req, res) => {
  try {
    const { platform, status, search, sortBy, order } = req.query;
    let ads = getAds();

    // Apply filters
    if (platform) {
      ads = ads.filter(ad => ad.platform === platform);
    }
    if (status) {
      ads = ads.filter(ad => ad.status === status);
    }
    if (search) {
      const searchLower = search.toLowerCase();
      ads = ads.filter(ad => 
        ad.title.toLowerCase().includes(searchLower) ||
        ad.description.toLowerCase().includes(searchLower)
      );
    }

    // Sort
    if (sortBy) {
      ads.sort((a, b) => {
        const multiplier = order === 'desc' ? -1 : 1;
        if (sortBy === 'date') {
          return multiplier * (new Date(a.createdAt) - new Date(b.createdAt));
        }
        if (sortBy === 'impressions' || sortBy === 'clicks' || sortBy === 'spend') {
          return multiplier * (a.metrics[sortBy] - b.metrics[sortBy]);
        }
        return 0;
      });
    }

    res.json({ ads, total: ads.length });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single ad
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const ads = getAds();
    const ad = ads.find(a => a.id === req.params.id);

    if (!ad) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    res.json(ad);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new ad
router.post('/', authenticateToken, (req, res) => {
  try {
    const { title, description, platform, targetUrl, imageUrl, budget, targeting } = req.body;

    if (!title || !platform) {
      return res.status(400).json({ message: 'Title and platform are required' });
    }

    const ads = getAds();
    const newAd = {
      id: uuidv4(),
      userId: req.user.id,
      title,
      description: description || '',
      platform,
      targetUrl: targetUrl || '',
      imageUrl: imageUrl || '',
      budget: budget || 0,
      targeting: targeting || {},
      status: 'active',
      metrics: {
        impressions: 0,
        clicks: 0,
        conversions: 0,
        spend: 0,
        ctr: 0,
        cpc: 0,
        conversationRate: 0
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    ads.push(newAd);
    saveAds(ads);

    res.status(201).json({ message: 'Ad created successfully', ad: newAd });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update ad
router.put('/:id', authenticateToken, (req, res) => {
  try {
    const ads = getAds();
    const adIndex = ads.findIndex(a => a.id === req.params.id);

    if (adIndex === -1) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    const updatedAd = {
      ...ads[adIndex],
      ...req.body,
      id: ads[adIndex].id, // Prevent ID change
      userId: ads[adIndex].userId, // Prevent user ID change
      createdAt: ads[adIndex].createdAt, // Prevent creation date change
      updatedAt: new Date().toISOString()
    };

    ads[adIndex] = updatedAd;
    saveAds(ads);

    res.json({ message: 'Ad updated successfully', ad: updatedAd });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete ad
router.delete('/:id', authenticateToken, (req, res) => {
  try {
    const ads = getAds();
    const filteredAds = ads.filter(a => a.id !== req.params.id);

    if (ads.length === filteredAds.length) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    saveAds(filteredAds);
    res.json({ message: 'Ad deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update ad metrics (simulate tracking)
router.patch('/:id/metrics', authenticateToken, (req, res) => {
  try {
    const ads = getAds();
    const adIndex = ads.findIndex(a => a.id === req.params.id);

    if (adIndex === -1) {
      return res.status(404).json({ message: 'Ad not found' });
    }

    const { impressions, clicks, conversions, spend } = req.body;
    const ad = ads[adIndex];

    ad.metrics = {
      impressions: impressions || ad.metrics.impressions,
      clicks: clicks || ad.metrics.clicks,
      conversions: conversions || ad.metrics.conversions,
      spend: spend || ad.metrics.spend,
      ctr: ad.metrics.impressions > 0 ? (ad.metrics.clicks / ad.metrics.impressions * 100).toFixed(2) : 0,
      cpc: ad.metrics.clicks > 0 ? (ad.metrics.spend / ad.metrics.clicks).toFixed(2) : 0,
      conversationRate: ad.metrics.clicks > 0 ? (ad.metrics.conversions / ad.metrics.clicks * 100).toFixed(2) : 0
    };
    ad.updatedAt = new Date().toISOString();

    saveAds(ads);
    res.json({ message: 'Metrics updated successfully', ad });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
