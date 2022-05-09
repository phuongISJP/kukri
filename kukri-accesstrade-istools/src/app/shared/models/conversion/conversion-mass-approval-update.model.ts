export class ConversionMassApprovalUpdate {
    public readonly campaignId: number;
    public readonly campaignName: string;
    public readonly status: string;
    public readonly conversionConfirmationTimeType: string;
    public confirmationDate: string;
    public conversionIds: number[];
    public transactionIds: string[];

    constructor( campaignId: number, campaignName: string, status: string, conversionConfirmationTimeType: string) {
        this.campaignId = campaignId;
        this.campaignName = campaignName;
        this.status = status;
        this.conversionConfirmationTimeType = conversionConfirmationTimeType;
    }
}