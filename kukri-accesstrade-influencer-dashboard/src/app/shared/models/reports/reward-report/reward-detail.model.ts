export class RewardDetail {
    public campaignName: string;
    public transactionId: string;
    public customerType: string;
    public clickTime: string;
    public conversionTime: string;
    public confirmationTime: string;
    public reward: number;
    public status: string;

    constructor( campaignName: string, transactionId: string, customerType: string, clickTime: string, conversionTime: string, confirmationTime: string, reward: number, status: string ) {
        this.campaignName = campaignName
        this.transactionId = transactionId;
        this.customerType = customerType;
        this.clickTime = clickTime;
        this.conversionTime = conversionTime;
        this.confirmationTime = confirmationTime;
        this.reward = reward;
        this.status = status;
    }
}