const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../data');
const usersFile = path.join(dataDir, 'users.json');
const adsFile = path.join(dataDir, 'ads.json');
const savedAdsFile = path.join(dataDir, 'savedAds.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize files if they don't exist
if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
}
if (!fs.existsSync(adsFile)) {
  fs.writeFileSync(adsFile, JSON.stringify([], null, 2));
}
if (!fs.existsSync(savedAdsFile)) {
  fs.writeFileSync(savedAdsFile, JSON.stringify({}, null, 2));
}

// Users
const getUsers = () => {
  try {
    const data = fs.readFileSync(usersFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const saveUsers = (users) => {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

// Ads
const getAds = () => {
  try {
    const data = fs.readFileSync(adsFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const saveAds = (ads) => {
  fs.writeFileSync(adsFile, JSON.stringify(ads, null, 2));
};

// Saved Ads (from external sources)
const getSavedAds = (userId) => {
  try {
    const data = fs.readFileSync(savedAdsFile, 'utf8');
    const allSavedAds = JSON.parse(data);
    return allSavedAds[userId] || [];
  } catch (error) {
    return [];
  }
};

const saveAdToFavorites = (userId, ad) => {
  try {
    const data = fs.readFileSync(savedAdsFile, 'utf8');
    const allSavedAds = JSON.parse(data);
    
    if (!allSavedAds[userId]) {
      allSavedAds[userId] = [];
    }
    
    // Check if ad already exists
    const existingIndex = allSavedAds[userId].findIndex(a => a.id === ad.id);
    if (existingIndex === -1) {
      allSavedAds[userId].push(ad);
    } else {
      allSavedAds[userId][existingIndex] = ad;
    }
    
    fs.writeFileSync(savedAdsFile, JSON.stringify(allSavedAds, null, 2));
    return ad;
  } catch (error) {
    console.error('Error saving ad to favorites:', error);
    throw error;
  }
};

const removeSavedAd = (userId, adId) => {
  try {
    const data = fs.readFileSync(savedAdsFile, 'utf8');
    const allSavedAds = JSON.parse(data);
    
    if (allSavedAds[userId]) {
      allSavedAds[userId] = allSavedAds[userId].filter(ad => ad.id !== adId);
      fs.writeFileSync(savedAdsFile, JSON.stringify(allSavedAds, null, 2));
    }
  } catch (error) {
    console.error('Error removing saved ad:', error);
    throw error;
  }
};

const getSavedAdById = (userId, adId) => {
  const savedAds = getSavedAds(userId);
  return savedAds.find(ad => ad.id === adId);
};

module.exports = {
  getUsers,
  saveUsers,
  getAds,
  saveAds,
  getSavedAds,
  saveAdToFavorites,
  removeSavedAd,
  getSavedAdById
};
