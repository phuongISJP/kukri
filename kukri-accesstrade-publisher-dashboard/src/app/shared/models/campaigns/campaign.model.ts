import { Item } from '../common/item.model';
import { Reward } from './reward.model';
import { RewardSummarries } from './reward-summaries.model';

export class Campaign {
    id: number;
    name: string;
    url: string;
    imageUrl: string;
    categories: Item[];
    type: string;
    startDate: Date;
    endDate: Date;
    defaultRewards: Reward[];
    categoryRewards: Reward[];
    pointBack: boolean;
    selfConversion: string;
    budgetType: string;
    budget: number;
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
    rewardSummarries: RewardSummarries[];

    constructor( id: number, name: string ) {
        this.id = id;
        this.name = name;
    }
}
