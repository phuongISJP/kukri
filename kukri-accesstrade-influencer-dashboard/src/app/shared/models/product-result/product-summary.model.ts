import { RewardDetails } from '../product/reward-details.model';

export class ProductSummary {
    documentId: string;
    name: string;
    imageUrl: string;
    price: number;
    discountedPrice: number;
    campaignId: number;
    rewards: RewardDetails[];
    countryCode: string;
}