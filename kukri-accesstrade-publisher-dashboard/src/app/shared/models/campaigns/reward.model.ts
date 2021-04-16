export class Reward {
    id: string;
    name: string;
    reward: number;
    rewardByPublisherCurrency: number;
    type: string;
    customerType: string;
    constructor( id: string, name: string, reward: number,
        rewardByPublisherCurrency: number, type: string, customerType: string ) {
        this.id = id;
        this.name = name;
        this.reward = reward;
        this.rewardByPublisherCurrency = rewardByPublisherCurrency;
        this.type = type;
        this.customerType = customerType;
    }
}