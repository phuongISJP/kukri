import { conversionStatus, conversionIdType } from '../../constants';
export class ConversionMassApprovalConditions {
    public selectedCampaignId: number;
    public selectedCampaignName: string;
    public selectedConfirmationDate: string;
    public selectedConversionIdType: string;
    public selectedConversionStatus: string;
    public ids: string;

    constructor() {
        this.selectedConversionStatus = conversionStatus.approved;
        this.selectedConversionIdType = conversionIdType.conversionId;
    }
}