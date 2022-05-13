export class ShowCreative {
    campaignId: number;
    campaignStatus: string;
    creativeType: number;
    creative: any;

    constructor( campaignId: number, campaignStatus: string, creativeType: number, creative: any ) {
        this.campaignId = campaignId;
        this.campaignStatus = campaignStatus;
        this.creativeType = creativeType;
        this.creative = creative;
    }
}