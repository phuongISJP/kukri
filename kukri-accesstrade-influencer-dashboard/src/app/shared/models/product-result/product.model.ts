export class Product {
    public imageUrl: string;
    public name: string;
    public price: number;
    public reward: number;
    public rewardRate: number;
    public currencyCode: string;

    constructor( imageUrl: string, name: string, price: number, reward: number, rewardRate: number, currencyCode: string ) {
        this.imageUrl = imageUrl;
        this.name = name;
        this.price = price;
        this.reward = reward;
        this.rewardRate = rewardRate;
        this.currencyCode = currencyCode;
    }
}