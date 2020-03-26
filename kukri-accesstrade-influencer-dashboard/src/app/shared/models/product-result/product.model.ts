import { RewardDetails } from '../reward-details.model';

export class Product {
    public imageUrl: string;
    public name: string;
    public price: number;
    public rewards: RewardDetails[];
    public countryCode: string;

    constructor( imageUrl: string, name: string, price: number, rewards: RewardDetails[], countryCode: string ) {
        this.imageUrl = imageUrl;
        this.name = name;
        this.price = price;
        this.rewards = rewards;
        this.countryCode = countryCode;
    }
}