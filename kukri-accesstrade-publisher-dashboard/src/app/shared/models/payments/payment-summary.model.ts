export class PaymentSummary {
    constructor(
        public availableWithdraw: number,
        public availablePayment: number,
        public rewardApproved: number,
        public rewardProcessedPayment: number,
        public rewardToBePaid: number) {
    }
}
