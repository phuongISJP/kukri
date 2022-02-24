export class PendingForMerchantPaymentConfiguration {
    public countryCode: string;
    public hasPendingMerchantPayment: boolean;

    constructor() {
        this.countryCode = "";
        this.hasPendingMerchantPayment = false;
    }
}