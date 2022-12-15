import { ItemGroup } from '../common';
import { Item } from '../common/item.model';
import { CategoryReward } from './category-reward.model';
import { Reward } from './reward.model';

export class Campaign {
    id: number;
    name: string;
    url: string;
    imageUrl: string;
    categories: ItemGroup<any>[];
    type: string;
    startDate: Date;
    endDate: Date;
    defaultRewards: Reward[];
    categoryRewards: CategoryReward[];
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
    campaignStatus: string;
    quickLinkAvailable: boolean;
    isRewardsByCategoriesVisible: boolean;
    isCjAffiliateCampaign: boolean;
    requiredActionLocal: string;
    requiredActionEnglish: string;
    rejectConditionLocal: string;
    rejectConditionEnglish: string;
    validationTermLocal: string;
    validationTermEnglish: string;
    conversionWindow: string;

    constructor( id: number, name: string ) {
        this.id = id;
        this.name = name;
    }
}

