export class Campaign {
    id: number;
    name: string;
    logoUrl: string;
    reward: string;
    category: string;
    isPointSiteAllowed: boolean;
    isSelfConversionAllowed: boolean;
    hasBannerLink: boolean;
    hasTextLink: boolean;
    hasCustomLink: boolean;
    hasProductFeed: boolean;
    hasSeoContent: boolean; 
    affiliatedAt: Date;
    appliedAt: Date;
    rejectedAt: Date; 
    isAffiliated: boolean;
    isApplied: boolean;
    isRejected: boolean;
}