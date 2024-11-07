import { ItemGroup } from '../common';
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
    isLatest?: boolean;
    haveUpsizedRewards?: boolean;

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
