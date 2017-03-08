/**
 *  Reward types 
 */
export module rewardType {
    export const cpc: string = 'CPC';
    export const cpaFixed: string = 'CPA_FIXED';
    export const cpaSales: string = 'CPA_SALES';
};

/**
 *  Campaign tabs
 */
export module campaignTab {
    export const details: string = 'details';
    export const banners: string = 'banners';
    export const textLinks: string = 'text-links';
    export const customCreatives: string = 'custom-creatives';
    export const productFeed: string = 'product-feed';
    export const seoContent: string = 'seo-content';
};
export const campaignTabs: string[] = [
    campaignTab.details,
    campaignTab.banners,
    campaignTab.textLinks,
    campaignTab.customCreatives,
    campaignTab.productFeed,
    campaignTab.seoContent
]; 
