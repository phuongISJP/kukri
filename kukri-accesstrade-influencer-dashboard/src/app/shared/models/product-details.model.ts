import { RewardDetails } from './reward-details.model';
export class ProductDetails {
    id: string;
    name: string;
    description: string;
    country_code: string;
    image_url: string;
    landing_url: string;
    price: number;
    discounted_price: number;
    category_id: string;
    campaign_id: number;
    clickUrl: string;
    rewards: RewardDetails[];
    siteId: number;
}