export class CampaignCount {

    featuredCampaignCount: number;
    fastestGrowingCampaignCount: number;
    topCampaignCount: number;
    unaffiliatedCampaignCount: number;
    appliedCampaignCount: number;
    affiliatedCampaignCount: number;
    rejectedCampaignCount: number;
    pausedCampaignCount: number;
    terminatedCampaignCount: number;

    constructor( featuredCampaignCount: number, fastestGrowingCampaignCount: number,
        topCampaignCount: number, unaffiliatedCampaignCount: number, appliedCampaignCount: number,
        affiliatedCampaignCount: number, rejectedCampaignCount: number, pausedCampaignCount: number, terminatedCampaignCount: number ) {
        this.featuredCampaignCount = featuredCampaignCount;
        this.fastestGrowingCampaignCount = fastestGrowingCampaignCount;
        this.topCampaignCount = topCampaignCount;
        this.unaffiliatedCampaignCount = unaffiliatedCampaignCount;
        this.appliedCampaignCount = appliedCampaignCount;
        this.affiliatedCampaignCount = affiliatedCampaignCount;
        this.rejectedCampaignCount = rejectedCampaignCount;
        this.pausedCampaignCount = pausedCampaignCount;
        this.terminatedCampaignCount = terminatedCampaignCount;
    }
}