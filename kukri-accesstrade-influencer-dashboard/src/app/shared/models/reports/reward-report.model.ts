export class RewardReport {
    
    public confirmationTime: string;
    public transactionId: string;
    public reward: string;
    public status: string;
constructor( confirmationTime?: string, transactionId?: string, reward?: string, status?: string) {
    this.confirmationTime = confirmationTime;
    this.transactionId = transactionId;
    this.reward = reward;
    this.status = status;
}
}