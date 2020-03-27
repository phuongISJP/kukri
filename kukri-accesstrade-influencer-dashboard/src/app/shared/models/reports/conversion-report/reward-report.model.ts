export class RewardReport {
    
    public conversionTime: string;
    public transactionId: string;
    public reward: string;
    public status: string;
constructor( conversionTime?: string, transactionId?: string, reward?: string, status?: string) {
    this.conversionTime = conversionTime;
    this.transactionId = transactionId;
    this.reward = reward;
    this.status = status;
}
}