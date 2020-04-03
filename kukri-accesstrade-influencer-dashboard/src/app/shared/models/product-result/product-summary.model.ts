import { RewardDetails } from '../product/reward-details.model';

export class ProductSummary {
    id: string;
    name: string;
    imageUrl: string;
    price: number;
    campaignId: number;
    rewards: RewardDetails[];
    countryCode: string;
}