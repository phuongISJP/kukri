export class AffiliationMassRestriction {
    public readonly countryCode: string;
    public campaignIds: number[];
    public publisherIds: number[];
    public siteIds: number[];
    public readonly restrictionType: string;
    public readonly includeCampaignIds: boolean;

    constructor(countryCode: string, campaignIds: number[], publisherIds: number[], siteIds: number[],
            restrictionType: string, includeCampaignIds: boolean) {
        this.countryCode = countryCode;
        this.campaignIds = campaignIds;
        this.publisherIds = publisherIds;
        this.siteIds = siteIds;
        this.restrictionType = restrictionType;
        this.includeCampaignIds = includeCampaignIds;
    }
}