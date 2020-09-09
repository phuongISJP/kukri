import { countryCodes } from './common';

/**
 *  Reward types
 */
export module rewardType {
    export const cpc: string = 'CPC';
    export const cpaFixed: string = 'CPA_FIXED';
    export const cpaSales: string = 'CPA_SALES';
};

/**
 *  Campaign types
 */
export const campaignTypes: string[] = ['CPC', 'CPL', 'CPA', 'CPS']

/**
 *  Affiliation statues
 */
export module affiliationStatus {
    export const unaffiliated: string = 'NEW';
    export const approved: string = 'APPROVED';
    export const applying: string = 'APPLYING';
    export const rejected: string = 'REJECTED';
};
export const affiliationStatuses: string[] = [affiliationStatus.unaffiliated, affiliationStatus.approved, affiliationStatus.applying, affiliationStatus.rejected];
export module affiliationStatusLocalization{
    export const NEW: string = 'Available';
    export const APPROVED: string = 'Affiliated';
    export const APPLYING: string = 'Applied';
    export const REJECTED: string = 'Rejected';
}

export module affiliationStatusIconClass {
    export const unaffiliated: string = 'btn-success ion ion-star';
    export const applying: string = 'btn-primary ion-ios-clock';
    export const approved: string = 'btn-info ion-checkmark';
    export const rejected: string = 'btn-danger ion-close';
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
    export const quickLink: string = 'quick-link';
};
export const campaignTabs: string[] = [
    campaignTab.details,
    campaignTab.banners,
    campaignTab.textLinks,
    campaignTab.customCreatives,
    campaignTab.productFeed,
    campaignTab.seoContent,
    campaignTab.quickLink
];

/**
 *  Self conversion restrictions
 */
export module selfConversionRestriction {
    export const allowed: string = 'ALLOWED';
    export const allowedOnce: string = 'ALLOWED_ONCE';
    export const notAllowed: string = 'NOT_ALLOWED';
};

/**
 *  Budget types
 */
export module budgetType {
    export const salesCount: string = 'SALES_COUNT';
    export const salesReward: string = 'SALES_REWARD';
    export const clickCount: string = 'CLICK_COUNT';
    export const clickReward: string = 'CLICK_REWARD';
    export const dailySalesCount: string = 'DAILY_SALES_COUNT';
}

/**
 * Regular expression
 */
export const defaultAcceptedLandingUrlsPattern: string = ".*";

/**
 * publisher registration campaign tracking name
 */
export const publisherRegistrationCampaign = "PUBLISHER_REGISTRATION";

export module campaignStatus {
    export const terminated: string = 'TERMINATED';
    export const running: string = 'RUNNING';
};

export const countryCodeTypes: string[] = [countryCodes.indonesia, countryCodes.malaysia, countryCodes.singapore, countryCodes.vietnam, countryCodes.thailand];

export module countryNames{
    export const VN: string = 'Vietnam';
    export const TH: string = 'Thailand';
    export const ID: string = 'Indonesia';
    export const MY: string = 'Malaysia';
    export const SG: string = 'Singapore';
};