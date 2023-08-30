export class CampaignCount {

    constructor(
        public featuredCampaignCount?: number,
        public fastestGrowingCampaignCount?: number,
        public topCampaignCount?: number,
        public unaffiliatedCampaignCount?: number,
        public appliedCampaignCount?: number,
        public affiliatedCampaignCount?: number,
        public rejectedCampaignCount?: number,
        public pausedCampaignCount?: number,
        public terminatedCampaignCount?: number
    ) {
    }
}