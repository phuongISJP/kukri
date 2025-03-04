import { Item, ItemGroup } from '../common';
import { Reward } from './reward.model';
import { CategoryRewards } from './category-reward.model';
import { HighestRewardSummaries } from './highest-reward-summaries.model';

export class Campaign {
    id: number;
    name: string;
    url: string;
    imageUrl: string;
    categories: ItemGroup[];
    type: string;
    startDate: Date;
    endDate: Date;
    defaultRewards: Reward[];
    categoryRewards: CategoryRewards[];
    description: string;
    englishDescription: string;
    displayDescription: string;
    affiliationStatus: string;
    appliedDate: Date;
    rejectedDate: Date;
    customCreativesAvailable: boolean;
    seoContentAvailable: boolean;
    productFeedAvailable: boolean;
    imageCreativeGroupAvailable: boolean;
    textLinksAvailable: boolean;
    isSelected = false;
    currency: string;
    quickLinkAvailable: boolean;
    isRewardsByCategoriesVisible: boolean;
    isCjAffiliateCampaign: boolean;
    pausedDate: Date;
    highestRewardSummaries: HighestRewardSummaries[];
    campaignStatus: string;
    deviceTypes: string[];
    customerCountries: string[];
    requiredActionLocal: string;
    requiredActionEnglish: string;
    rejectConditions: string[];
    rejectConditionLocal: string;
    rejectConditionEnglish: string;
    validationTermLocal: string;
    validationTermEnglish: string;
    conversionWindow: string;
    isReferralCampaign: boolean;
    validTrafficRestrictions: string;
    invalidTrafficRestrictions: string;
    campaignApplication: string;
    isApplied?: boolean;
    isLatest?: boolean;
    haveUpsizedReward?: boolean;

    constructor( id: number, name: string ) {
        this.id = id;
        this.name = name;
    }
}

export class FindCampaignDetailsRequest {
    constructor(
        public campaignId: number,
        public siteId: number,
        public fromDate?: string,
        public toDate?: string,
    ) {
    }
}

export class ApplyCampaignRequest {
    constructor(
        public siteId: number,
        public campaignIds: number[]
    ) {
    }
}

export class CountCampaignSummariesRequest {
    constructor(
        public siteId: number,
        public keyword: string,
        public selectedCategories: string,
        public selectedCampaignTypes: string,
        public selectedCampaignApplications: string,
        public selectedCountries: string
    ) {
    }
}

export class FindCampaignListRequest {
    constructor(
        public siteId: number,
        public keyword: string,
        public selectedCategories: string,
        public selectedCampaignTypes: string,
        public selectedCampaignApplications: string,
        public selectedCountries: string,
        public startIndex?: number,
        public size?: number
    ) {
    }
}

export class CampaignListPayload {
    constructor(
        public conditions: FindCampaignListRequest,
        public isLoadingMore?: boolean,
    ) {
    }
};

export class SelectedCampaign {
    constructor(
        public id: number,
        public name: string,
        public tab: string,
        public isAffiliated: boolean = false,
        public isCjAffiliateCampaign: boolean = false,
        public landingUrl: string = '',
        public imageUrl: string = '',
        public anchorText: string = '',
        public selectedOriginalCreative: Item = null,
        public isQuickLink: boolean = false
    ) {
    }
}

export class RecommendedCampaigns {
    constructor(
        public featuredCampaigns: Campaign[],
        public topCampaigns: Campaign[],
        public fastestGrowingCampaigns: Campaign[]
    ) {
    }
}

