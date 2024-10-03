export class PaymentSummary {
    constructor(
        public lifetimeTotalPaidReward: number,
        public availablePayment: number,
        public rewardApproved: number,
        public rewardProcessedPayment: number,
        public rewardToBePaid: number) {
    }
}
