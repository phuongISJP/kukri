export class MerchantPaymentApprovedEnableConfiguration {
    public countryCode: string;
    public isMerchantPaymentApprovedEnabled: boolean;

    constructor(countryCode: string, isMerchantPaymentApprovedEnabled: boolean) {
        this.countryCode = countryCode;
        this.isMerchantPaymentApprovedEnabled = isMerchantPaymentApprovedEnabled;
    }
}