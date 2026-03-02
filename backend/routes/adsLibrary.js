const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const AdsLibraryService = require('../services/adsLibrary');
const { getSavedAds, saveAdToFavorites, removeSavedAd, getSavedAdById } = require('../utils/storage');

const adsLibraryService = new AdsLibraryService();

// Search external ads from Facebook Ads Library
router.post('/search', authenticateToken, async (req, res) => {
  try {
    const {
      searchTerm,
      adReachedCountries,
      adActiveStatus,
      adType,
      publisherPlatform,
      callToAction,
      limit
    } = req.body;

    const results = await adsLibraryService.searchAds({
      searchTerm,
      adReachedCountries,
      adActiveStatus,
      adType,
      publisherPlatform,
      callToAction,
      limit
    });

    res.json({
      success: true,
      ads: results.data,
      count: results.data.length,
      searchTerm
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching ads',
      error: error.message
    });
  }
});

// Get trending ads
router.get('/trending', authenticateToken, async (req, res) => {
  try {
    const { limit = 20, country, industry } = req.query;

    const trendingAds = await adsLibraryService.getTrendingAds({
      limit: parseInt(limit),
      country,
      industry
    });

    res.json({
      success: true,
      ads: trendingAds,
      count: trendingAds.length
    });
  } catch (error) {
    console.error('Trending ads error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching trending ads',
      error: error.message
    });
  }
});

// Get ads by page/advertiser
router.get('/advertiser/:pageId', authenticateToken, async (req, res) => {
  try {
    const { pageId } = req.params;
    const { limit = 30 } = req.query;

    const ads = await adsLibraryService.getAdsByPage(pageId, {
      limit: parseInt(limit)
    });

    res.json({
      success: true,
      ads,
      count: ads.length
    });
  } catch (error) {
    console.error('Advertiser ads error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching advertiser ads',
      error: error.message
    });
  }
});

// Get detailed ad information
router.get('/details/:adId', authenticateToken, async (req, res) => {
  try {
    const { adId } = req.params;
    const adDetails = await adsLibraryService.getAdDetails(adId);

    res.json({
      success: true,
      ad: adDetails
    });
  } catch (error) {
    console.error('Ad details error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching ad details',
      error: error.message
    });
  }
});

// Save ad to favorites
router.post('/save', authenticateToken, async (req, res) => {
  try {
    const { ad } = req.body;
    const userId = req.user.id;

    const savedAd = {
      ...ad,
      savedBy: userId,
      savedAt: new Date().toISOString(),
      notes: '',
      tags: []
    };

    saveAdToFavorites(userId, savedAd);

    res.json({
      success: true,
      message: 'Ad saved to favorites',
      ad: savedAd
    });
  } catch (error) {
    console.error('Save ad error:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving ad',
      error: error.message
    });
  }
});

// Get user's saved ads
router.get('/saved', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const savedAds = getSavedAds(userId);

    res.json({
      success: true,
      ads: savedAds,
      count: savedAds.length
    });
  } catch (error) {
    console.error('Get saved ads error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching saved ads',
      error: error.message
    });
  }
});

// Remove ad from favorites
router.delete('/saved/:adId', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { adId } = req.params;

    removeSavedAd(userId, adId);

    res.json({
      success: true,
      message: 'Ad removed from favorites'
    });
  } catch (error) {
    console.error('Remove saved ad error:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing saved ad',
      error: error.message
    });
  }
});

// Update saved ad notes/tags
router.patch('/saved/:adId', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { adId } = req.params;
    const { notes, tags } = req.body;

    const savedAd = getSavedAdById(userId, adId);
    if (!savedAd) {
      return res.status(404).json({
        success: false,
        message: 'Saved ad not found'
      });
    }

    savedAd.notes = notes !== undefined ? notes : savedAd.notes;
    savedAd.tags = tags !== undefined ? tags : savedAd.tags;
    savedAd.updatedAt = new Date().toISOString();

    // Update in storage
    removeSavedAd(userId, adId);
    saveAdToFavorites(userId, savedAd);

    res.json({
      success: true,
      message: 'Saved ad updated',
      ad: savedAd
    });
  } catch (error) {
    console.error('Update saved ad error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating saved ad',
      error: error.message
    });
  }
});

module.exports = router;
