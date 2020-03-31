import { RewardDetails } from '../product/reward-details.model';

export class ProductSummary {
    public id: string;
    public name: string;
    public imageUrl: string;
    public price: number;
    public campaignId: number;
    public rewards: RewardDetails[];
    public countryCode: string;

    constructor( id: string, name: string, imageUrl: string, price: number, campaignId: number, rewards: RewardDetails[], countryCode: string ) {
        this.id = id;
        this.name = name;
        this.imageUrl = imageUrl;
        this.price = price;
        this.campaignId = campaignId;
        this.rewards = rewards;
        this.countryCode = countryCode;
    }
}