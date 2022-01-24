export class PendingForMerchantPaymentConfiguration {
    public countryCode: string;
    public hasPendingMerchantPayment: boolean;

    constructor(countryCode: string, hasPendingMerchantPayment: boolean) {
        this.countryCode = countryCode;
        this.hasPendingMerchantPayment = hasPendingMerchantPayment;
    }
}