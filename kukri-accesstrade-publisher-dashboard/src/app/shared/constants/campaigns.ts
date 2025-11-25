import { Item, ItemGroup } from '../models';

/**
 *  Reward types
 */
export namespace rewardType {
    export const cpc: string = 'CPC';
    export const cpaFixed: string = 'CPA_FIXED';
    export const cpaSales: string = 'CPA_SALES';
};

/**
 *  Campaign types
 */
export const campaignTypes: ItemGroup[] =[
    new ItemGroup('CPC', 'CPC'),
    new ItemGroup('CPL', 'CPL'),
    new ItemGroup('CPA', 'CPA'),
    new ItemGroup('CPS', 'CPS') ];

/**
 *  Affiliation statues
 */
export namespace affiliationStatus {
    export const unaffiliated: string = 'NEW';
    export const approved: string = 'APPROVED';
    export const applying: string = 'APPLYING';
    export const rejected: string = 'REJECTED';
};
export const affiliationStatuses: string[] = [affiliationStatus.unaffiliated, affiliationStatus.approved, affiliationStatus.applying, affiliationStatus.rejected];
export namespace affiliationStatusLocalization{
    export const NEW: string = 'Available';
    export const APPROVED: string = 'Affiliated';
    export const APPLYING: string = 'Applied';
    export const REJECTED: string = 'Rejected';
}

export namespace affiliationStatusIconClass {
    export const unaffiliated: string = 'btn-success ion ion-star';
    export const applying: string = 'btn-primary ion-ios-clock';
    export const approved: string = 'btn-info ion-checkmark';
    export const rejected: string = 'btn-danger ion-close';
};

/**
 *  Campaign tabs
 */
export namespace campaignTab {
    export const details: string = 'details';
    export const banners: string = 'banners';
    export const textLinks: string = 'text-links';
    export const customCreatives: string = 'custom-creatives';
    export const productFeed: string = 'product-feed';
    export const seoContent: string = 'seo-content';
    export const affiliateLink: string = 'affiliate-link';
};
export const campaignTabs: string[] = [
    campaignTab.details,
    campaignTab.banners,
    campaignTab.textLinks,
    campaignTab.customCreatives,
    campaignTab.productFeed,
    campaignTab.seoContent,
    campaignTab.affiliateLink
];

/**
 *  Self conversion restrictions
 */
export namespace selfConversionRestriction {
    export const allowed: string = 'ALLOWED';
    export const allowedOnce: string = 'ALLOWED_ONCE';
    export const notAllowed: string = 'NOT_ALLOWED';
};

/**
 *  Budget types
 */
export namespace budgetType {
    export const conversionCount: string = 'CONVERSION_COUNT';
    export const conversionTotalCommission: string = 'CONVERSION_TOTAL_COMMISSION';
    export const clickCount: string = 'CLICK_COUNT';
    export const clickTotalCommission: string = 'CLICK_TOTAL_COMMISSION';
}

/**
 * Regular expression
 */
export const defaultAcceptedLandingUrlsPattern: string = ".*";

/**
 * publisher registration campaign tracking name
 */
export const publisherRegistrationCampaign = "PUBLISHER_REGISTRATION";

export namespace campaignStatus {
    export const terminated: string = 'TERMINATED';
    export const running: string = 'RUNNING';
};

export const campaignPlaceHolder = "Campaigns";

export namespace campaignTabName {
    export const recommended: string = 'Recommended';
    export const available: string = 'Available';
    export const applied: string = 'Applied';
    export const affiliated: string = 'Affiliated';
    export const rejected: string = 'Rejected';
    export const paused: string = 'Paused';
    export const terminated: string = 'Terminated';
};

export namespace campaignGroupName{
    export const featureCampaign: string = 'Featured Campaigns of the Week';
    export const fastestCampaign: string = 'Fastest Growing Campaigns';
    export const topCampaign: string = 'Top Campaigns';
}

export const campaignDateFormat: string = 'MMM DD';

export namespace campaignTabDescription{
    export const available: string = 'Select and apply the campaigns you are interested in'; 
    export const applied: string = 'The campaigns which are waiting for approval';
    export const affiliated: string = 'The campaigns which have been approved and ready for promotion now';
    export const rejected: string = 'The campaigns which have been rejected';
    export const paused: string = 'The campaigns which have been paused';
    export const terminated: string = 'The campaigns which have been terminated';
}

/**
 *  Status typed
 */
export namespace statusType {
    export const approved: string = 'APPROVED';
    export const rejected: string = 'REJECTED';
};

export namespace customCreativeTabName{
    export const customCreative: string = 'Custom Creatives';
    export const editCreative: string = 'Edit Creatives';
}

export namespace creativeType {
    export const image: number = 1;
    export const text: number = 2;
    export const quickLink: number = 11;
}

export const campaignTargetCampaignDeviceTypes: Item[] = [
    new Item( 'PC', 'REJECTED' ),
    new Item( 'Android', 'REJECTED' ),
    new Item( 'iPhone', 'REJECTED' ),
    new Item( 'Android Tablet', 'REJECTED' ),
    new Item( 'iPad', 'REJECTED' )
];

export enum CampaignDeviceType {
    PC = "PC",
    ANDROID = "Android",
    IPHONE = "iPhone",
    ANDROID_TABLET = 'Android Tablet',
    IPAD = 'iPad'
}

export const campaignGroupTargetDeviceTypes: ItemGroup[] = [
    new ItemGroup('PC Browser', 'PC_BROWSER', [new Item(CampaignDeviceType.PC)]),
    new ItemGroup('Mobile Browser', 'MOBILE_BROWSER', [new Item(CampaignDeviceType.ANDROID),
        new Item(CampaignDeviceType.IPHONE)]),
    new ItemGroup('Tablet Browser', 'TABLET_BROWSER', [new Item(CampaignDeviceType.ANDROID_TABLET),
        new Item(CampaignDeviceType.IPAD)]),
    new ItemGroup('Mobile App', 'MOBILE_APP', [new Item(CampaignDeviceType.ANDROID),
        new Item(CampaignDeviceType.IPHONE)]),
    new ItemGroup('Tablet App', 'TABLET_APP', [new Item(CampaignDeviceType.ANDROID_TABLET),
        new Item(CampaignDeviceType.IPAD)])];

export const isSiteChange = 'isSiteChange';
export const allowedImageExtensions: string[] = ['jpeg', 'jpg', 'png', 'svg', 'gif', 'bmp', 'eps'];

export const campaignApplications: ItemGroup[] =[
    new ItemGroup('Web only', 'WEB_ONLY'),
    new ItemGroup('Mobile App only', 'MOBILE_APP_ONLY'),
    new ItemGroup('Web and Mobile App', 'WEB_AND_MOBILE_APP')
];

export const longDateTimeFormat: string = 'MMM dd, yyyy HH:mm';

export const WEB_ONLY = 0;
export const MOBILE_APP_ONLY = 1;
export const WEB_AND_MOBILE_APP = 2;

export const PC_BROWSER = 0;
export const MOBILE_BROWSER = 1;
export const TABLET_BROWSER = 2;
export const MOBILE_APP = 3;
export const TABLET_APP = 4;

export const targetDevicesConfig  = {
    [campaignApplications[WEB_ONLY].value]: [PC_BROWSER, MOBILE_BROWSER, TABLET_BROWSER],
    [campaignApplications[MOBILE_APP_ONLY].value]: [MOBILE_APP, TABLET_APP],
    'default': [PC_BROWSER, MOBILE_BROWSER, TABLET_BROWSER, MOBILE_APP, TABLET_APP]
};
export enum TrafficRestrictionsTooltips {
    'Adult, Pornographic, & Violence' = 'ADULT_PORNOGRAPHIC_VIOLENCE_TOOLTIP',
    'Brand Bidding' = 'BRAND_BIDDING_TOOLTIP',
    'Cashback' = 'CASHBACK_TOOLTIP',
    'Coupon & Discount Codes' = 'COUPON_DISCOUNT_CODES_TOOLTIP',
    'Deep Linking' = 'DEEP_LINKING_TOOLTIP',
    'Direct Linking' = 'DIRECT_LINKING_TOOLTIP',
    'Display Ads' = 'DISPLAY_ADS_TOOLTIP',
    'Display Banner' = 'DISPLAY_BANNER_TOOLTIP',
    'Email Marketing' = 'EMAIL_MARKETING_TOOLTIP',
    'Gambling' = 'GAMBLING_TOOLTIP',
    'Incentive Traffic / Loyalty' = 'INCENTIVE_TRAFFIC_LOYALTY_TOOLTIP',
    'Interstitial' = 'INTERSTITIAL_TOOLTIP',
    'Native Ads' = 'NATIVE_ADS_TOOLTIP',
    'Pop-Up & Pop-Under' = 'POPUP_POP_UNDER_TOOLTIP',
    'Push Notification' = 'PUSH_NOTIFICATION_TOOLTIP',
    'Search Engine Marketing' = 'SEARCH_ENGINE_MARKETING_TOOLTIP',
    'Self conversion' = 'SELF_CONVERSION_TOOLTIP',
    'Social Media Ads' = 'SOCIAL_MEDIA_ADS_TOOLTIP',
    'Social Media Platform' = 'SOCIAL_MEDIA_PLATFORM_TOOLTIP',
    'Social Messager App' = 'SOCIAL_MESSAGER_APP_TOOLTIP',
    'Sub-affiliate Network' = 'SUB_AFFILIATE_NETWORK_TOOLTIP',
}

export const campaignDetailsPath = '/dashboard/sites/campaigns/details/';

export namespace campaignSelectorTypes {
    export const unaffiliatedCampaigns: string = 'unaffiliatedCampaigns';
    export const appliedCampaigns: string = 'appliedCampaigns';
    export const affiliatedCampaigns: string = 'affiliatedCampaigns';
    export const pausedCampaigns: string = 'pausedCampaigns';
    export const rejectedCampaigns: string = 'rejectedCampaigns';
    export const terminatedCampaigns: string = 'terminatedCampaigns';
}

export const campaignSelectorTypesList: string[] = [
    campaignSelectorTypes.unaffiliatedCampaigns,
    campaignSelectorTypes.appliedCampaigns,
    campaignSelectorTypes.affiliatedCampaigns,
    campaignSelectorTypes.pausedCampaigns,
    campaignSelectorTypes.rejectedCampaigns,
    campaignSelectorTypes.terminatedCampaigns
];
