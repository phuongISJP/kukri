export class PaymentSummary {
    public availableWithdraw: number;
    public availablePayment: number;
    public rewardPendingMerchantPayment: number;
    public rewardPendingInvoiceConfirmation: number;
    public balanceForwardedFrom: number;
    public rewardApprovedLastMonth: number;
    public rewardProcessedPayment: number;
    public rewardPaidThisMonth: number;
    public balanceForwardingToNextMonth: number;

    constructor(availableWithdraw: number, availablePayment: number, rewardPendingMerchantPayment: number,
        rewardPendingInvoiceConfirmation: number, balanceForwardedFrom: number,
        rewardApprovedLastMonth: number, rewardProcessedPayment: number,
        rewardPaidThisMonth: number, balanceForwardingToNextMonth: number) {
            this.availableWithdraw = availableWithdraw;
            this.rewardPendingMerchantPayment = rewardPendingMerchantPayment;
            this.rewardPendingInvoiceConfirmation = rewardPendingInvoiceConfirmation;
            this.balanceForwardedFrom = balanceForwardedFrom;
            this.rewardApprovedLastMonth = rewardApprovedLastMonth;
            this.rewardProcessedPayment = rewardProcessedPayment;
            this.rewardPaidThisMonth = rewardPaidThisMonth;
            this.balanceForwardingToNextMonth = balanceForwardingToNextMonth;
            this.availablePayment = availablePayment;
        }
}