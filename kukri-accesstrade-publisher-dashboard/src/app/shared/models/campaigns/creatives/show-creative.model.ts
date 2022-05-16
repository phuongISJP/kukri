export class ShowCreative {
    campaignId: number;
    campaignStatus: string;
    creativeType: number;
    creative: any;
    isCustomCreativeAvailable: boolean;
    isQuickLink: boolean;

    constructor( campaignId: number, campaignStatus: string, creativeType: number, creative: any, isCustomCreativeAvailable: boolean = false, isQuickLink: boolean = false ) {
        this.campaignId = campaignId;
        this.campaignStatus = campaignStatus;
        this.creativeType = creativeType;
        this.creative = creative;
        this.isCustomCreativeAvailable = isCustomCreativeAvailable;
        this.isQuickLink = isQuickLink;
    }
}