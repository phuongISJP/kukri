import { conversionStatus, updateIdType, conversionConfirmationTimeType } from '../../constants';
export class ConversionMassApprovalConditions {
    public selectedCampaignId: number;
    public selectedCampaignName: string;
    public selectedConfirmationDate: string;
    public selectedConversionIdType: string;
    public selectedConversionStatus: string;
    public selectedConversionConfirmationTimeType: string;
    public ids: string;

    constructor() {
        this.selectedConversionStatus = conversionStatus.approved;
        this.selectedConversionIdType = updateIdType.conversionId;
        this.selectedConversionConfirmationTimeType = conversionConfirmationTimeType.today;
    }
}