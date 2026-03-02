const axios = require('axios');

// Facebook Ads Library API Configuration
// Pentru producție, acestea ar trebui să fie în .env
const FACEBOOK_API_VERSION = 'v19.0';
const FACEBOOK_GRAPH_API = `https://graph.facebook.com/${FACEBOOK_API_VERSION}`;

/**
 * Search Facebook Ads Library
 * Note: This requires a Facebook Access Token with ads_read permission
 * For demo purposes, we'll simulate the API calls
 */
class AdsLibraryService {
  constructor(accessToken = null) {
    this.accessToken = accessToken || process.env.FACEBOOK_ACCESS_TOKEN;
  }

  /**
   * Search ads in Facebook Ads Library
   * @param {Object} params - Search parameters
   * @returns {Promise} Array of ads
   */
  async searchAds(params) {
    const {
      searchTerm = '',
      adReachedCountries = 'ALL',
      adActiveStatus = 'ALL',
      adType = 'ALL',
      callToAction = 'ALL',
      publisherPlatform = ['facebook', 'instagram'],
      limit = 50
    } = params;

    // Check if access token exists
    if (!this.accessToken || this.accessToken === '') {
      throw new Error('❌ Facebook Access Token is missing! Please add FACEBOOK_ACCESS_TOKEN to .env file. Use USER Access Token from Graph API Explorer with ads_read permission.');
    }

    // Facebook Ads Library API REQUIRES country as JSON array: ["US"]
    // If user selects 'ALL', default to 'US'
    const targetCountry = (adReachedCountries === 'ALL' || !adReachedCountries) ? 'US' : adReachedCountries;

    try {
      console.log('🌐 Fetching REAL ads from Facebook Ads Library API...');
      console.log(`Search: "${searchTerm}", Country: ${targetCountry}, Status: ${adActiveStatus}`);
      
      // Ads Library API requires specific parameter format
      const apiParams = {
        access_token: this.accessToken,
        search_terms: searchTerm || '',
        ad_reached_countries: JSON.stringify([targetCountry]), // Must be JSON array!
        ad_active_status: adActiveStatus !== 'ALL' ? adActiveStatus : 'ALL',
        limit: limit,
        fields: 'id,ad_creative_body,ad_creative_link_caption,ad_creative_link_title,ad_snapshot_url,page_id,page_name,publisher_platforms,ad_creation_time,ad_delivery_start_time,ad_delivery_stop_time,spend,impressions,currency,estimated_audience_size'
      };

      console.log('📤 Request params:', { ...apiParams, access_token: '***HIDDEN***' });

      const response = await axios.get(`${FACEBOOK_GRAPH_API}/ads_archive`, {
        params: apiParams,
        timeout: 15000
      });

      if (response.data && response.data.data) {
        console.log(`✅ Successfully fetched ${response.data.data.length} REAL ads from Facebook!`);
        
        // Transform Facebook API response to our format
        const transformedAds = response.data.data.map(ad => ({
          id: ad.id,
          adCreativeBody: ad.ad_creative_body || '',
          adCreativeLinkCaption: ad.ad_creative_link_caption || '',
          adCreativeLinkTitle: ad.ad_creative_link_title || '',
          adSnapshotUrl: ad.ad_snapshot_url || '',
          pageId: ad.page_id || '',
          pageName: ad.page_name || 'Unknown',
          publisherPlatform: ad.publisher_platforms || [],
          adCreationTime: ad.ad_creation_time || new Date().toISOString(),
          adDeliveryStartTime: ad.ad_delivery_start_time || null,
          adDeliveryStopTime: ad.ad_delivery_stop_time || null,
          status: ad.ad_delivery_stop_time ? 'INACTIVE' : 'ACTIVE',
          spend: ad.spend || { lower_bound: 0, upper_bound: 0 },
          impressions: ad.impressions || { lower_bound: 0, upper_bound: 0 },
          currency: ad.currency || 'USD',
          region: targetCountry,
          adType: ad.ad_type || 'Image',
          industry: this.guessIndustry(ad.ad_creative_body, ad.ad_creative_link_title),
          imageUrl: this.extractImageFromSnapshot(ad.ad_snapshot_url),
          callToAction: this.extractCTA(ad.ad_creative_link_title, ad.ad_creative_body),
          targetAudience: {
            ageMin: 18,
            ageMax: 65,
            gender: 'All',
            locations: [targetCountry]
          }
        }));

        return {
          data: transformedAds,
          paging: response.data.paging || { next: null, previous: null }
        };
      } else {
        throw new Error('No ads found in Facebook API response');
      }
    } catch (error) {
      console.error('❌ Error fetching from Facebook API:', error.message);
      if (error.response) {
        console.error('API Error Details:', error.response.data);
        throw new Error(`Facebook API Error: ${error.response.data.error?.message || error.message}`);
      }
      throw error;
    }
  }

  /**
   * Guess industry based on ad content
   */
  guessIndustry(body, title) {
    const text = `${body} ${title}`.toLowerCase();
    if (text.includes('shop') || text.includes('buy') || text.includes('sale')) return 'E-commerce';
    if (text.includes('tech') || text.includes('software') || text.includes('app')) return 'Tech';
    if (text.includes('fashion') || text.includes('clothing')) return 'Fashion';
    if (text.includes('food') || text.includes('restaurant')) return 'Food';
    if (text.includes('travel') || text.includes('hotel')) return 'Travel';
    if (text.includes('bank') || text.includes('loan')) return 'Finance';
    if (text.includes('health') || text.includes('fitness')) return 'Health';
    return 'General';
  }

  /**
   * Extract CTA from ad text
   */
  extractCTA(title, body) {
    const text = `${title} ${body}`.toLowerCase();
    if (text.includes('shop now')) return 'Shop Now';
    if (text.includes('learn more')) return 'Learn More';
    if (text.includes('sign up')) return 'Sign Up';
    if (text.includes('download')) return 'Download';
    if (text.includes('get started')) return 'Get Started';
    if (text.includes('book now')) return 'Book Now';
    if (text.includes('subscribe')) return 'Subscribe';
    if (text.includes('apply')) return 'Apply Now';
    if (text.includes('contact')) return 'Contact Us';
    if (text.includes('watch')) return 'Watch Now';
    return 'Learn More';
  }

  /**
   * Extract image URL from snapshot
   */
  extractImageFromSnapshot(snapshotUrl) {
    // Facebook snapshot URLs are not direct images
    // Return a placeholder or try to extract from snapshot
    return 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800';
  }

  /**
   * Get ad details by ID
   */
  async getAdDetails(adId) {
    // Simulate fetching detailed ad information
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      id: adId,
      adCreativeBody: 'Detailed ad content...',
      adCreativeLinkCaption: 'example.com',
      adCreativeLinkDescription: 'Learn more about our products',
      adCreativeLinkTitle: 'Check it out',
      adSnapshotUrl: `https://www.facebook.com/ads/library/?id=${adId}`,
      currencyCode: 'USD',
      estimatedAudienceSize: {
        lower_bound: 10000,
        upper_bound: 50000
      }
    };
  }

  /**
   * Get trending ads (uses real API with popular terms)
   */
  async getTrendingAds(params = {}) {
    const { limit = 20, country = 'ALL', industry = 'ALL' } = params;
    
    // Use searchAds with empty search term to get recent ads
    return this.searchAds({
      searchTerm: '',
      adReachedCountries: country,
      adActiveStatus: 'ACTIVE',
      limit: limit
    });
  }

  /**
   * Get ads by page/advertiser (requires page_id search)
   */
  async getAdsByPage(pageId, params = {}) {
    const { limit = 30 } = params;
    
    // Facebook API doesn't support direct page_id search in ads_archive
    // This would require using the page's ads endpoint
    throw new Error('getAdsByPage requires Facebook Page Ads API access. Use searchAds instead.');
  }
}

module.exports = AdsLibraryService;
