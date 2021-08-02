import { RewardDetails } from './reward-details.model';
export class ProductDetails {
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
    rewards: RewardDetails[];
    isAffiliated: boolean;
    campaignLogoUrl: string;
    base64EncodedImage: string;
    brandName: string;
}