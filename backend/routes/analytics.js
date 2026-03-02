const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { getAds } = require('../utils/storage');

// Get dashboard statistics
router.get('/dashboard', authenticateToken, (req, res) => {
  try {
    const ads = getAds();
    const activeAds = ads.filter(ad => ad.status === 'active');

    const totalImpressions = ads.reduce((sum, ad) => sum + ad.metrics.impressions, 0);
    const totalClicks = ads.reduce((sum, ad) => sum + ad.metrics.clicks, 0);
    const totalSpend = ads.reduce((sum, ad) => sum + ad.metrics.spend, 0);
    const totalConversions = ads.reduce((sum, ad) => sum + ad.metrics.conversions, 0);

    const avgCTR = totalImpressions > 0 ? (totalClicks / totalImpressions * 100).toFixed(2) : 0;
    const avgCPC = totalClicks > 0 ? (totalSpend / totalClicks).toFixed(2) : 0;

    // Platform breakdown
    const platformStats = {};
    ads.forEach(ad => {
      if (!platformStats[ad.platform]) {
        platformStats[ad.platform] = {
          count: 0,
          impressions: 0,
          clicks: 0,
          spend: 0
        };
      }
      platformStats[ad.platform].count++;
      platformStats[ad.platform].impressions += ad.metrics.impressions;
      platformStats[ad.platform].clicks += ad.metrics.clicks;
      platformStats[ad.platform].spend += ad.metrics.spend;
    });

    res.json({
      overview: {
        totalAds: ads.length,
        activeAds: activeAds.length,
        totalImpressions,
        totalClicks,
        totalSpend,
        totalConversions,
        avgCTR: parseFloat(avgCTR),
        avgCPC: parseFloat(avgCPC)
      },
      platformStats,
      topPerformingAds: ads
        .sort((a, b) => b.metrics.clicks - a.metrics.clicks)
        .slice(0, 5)
        .map(ad => ({
          id: ad.id,
          title: ad.title,
          platform: ad.platform,
          clicks: ad.metrics.clicks,
          impressions: ad.metrics.impressions,
          ctr: ad.metrics.ctr
        }))
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get performance over time (mock data for demo)
router.get('/performance', authenticateToken, (req, res) => {
  try {
    const { period = '7d' } = req.query;
    const days = period === '30d' ? 30 : 7;

    const data = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toISOString().split('T')[0],
        impressions: Math.floor(Math.random() * 10000) + 1000,
        clicks: Math.floor(Math.random() * 500) + 50,
        conversions: Math.floor(Math.random() * 50) + 5,
        spend: Math.floor(Math.random() * 500) + 100
      });
    }

    res.json({ period, data });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
