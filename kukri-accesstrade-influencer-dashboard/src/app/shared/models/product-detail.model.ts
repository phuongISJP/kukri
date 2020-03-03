import { RewardDetail } from './reward-detail.model';
export class ProductDetail {
    id: string;
    name: string;
    description: string;
    countryCode: string;
    imageUrl: string;
    landingUrl: string;
    price: number;
    discountedPrice: number;
    categoryId: string;
    campaignId: number;
    clickUrl: string;
    rewards: RewardDetail[];
}