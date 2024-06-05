import { ItemGroup } from '../common';
import { Reward } from './reward.model';
import { CategoryReward } from './category-reward.model';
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
    categoryRewards: CategoryReward[];
    budgets: Reward[];
    description: string;
    englishDescription: string;
    displayDescription: string;
    affiliationStatus: string;
    affiliatedDate: Date;
    appliedDate: Date;
    rejectedDate: Date;
    customCreativesAvailable: boolean;
    seoContentAvailable: boolean;
    productFeedAvailable: boolean;
    imageCreativeGroupAvailable: boolean;
    textLinksAvailable: boolean;
    isSelected: boolean = false;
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
    upsizedRewards: UpsizedReward[];

    constructor( id: number, name: string ) {
        this.id = id;
        this.name = name;
    }
}

export class UpsizedReward {

    constructor(
        public label: string,
        public startDate: Date,
        public endDate: Date,
        public percentage: number,
    ) {
    }

}
