/**
 * Created by anhcao on 2021/09/14
 */
export class PromoCategory {
    categoryId: string;
    numberOfPromos: number;

    constructor( categoryId: string, numberOfPromos: number ) {
        this.categoryId = categoryId;
        this.numberOfPromos = numberOfPromos;
    }
}

export class Promo {
    campaignId: number;
    imageUrl: string;
    campaignName: string;
    affiliateLink: string;
    categoryIds: string[];
    title: string;
    description: string;
    code: string;
    periodDays: number;
    remainDays: number;
    startDate: Date;
    endDate: Date;

    constructor( campaignId: number, imageUrl: string, campaignName: string, affiliateLink: string, categoryIds: string[],
        title: string, description: string, code: string, periodDays: number, remainDays: number, startDate: Date, endDate: Date ) {
        this.campaignId = campaignId;
        this.imageUrl = imageUrl;
        this.campaignName = campaignName;
        this.affiliateLink = affiliateLink;
        this.categoryIds = categoryIds;
        this.title = title;
        this.description = description;
        this.code = code;
        this.periodDays = periodDays;
        this.remainDays = remainDays;
        this.startDate = startDate;
        this.endDate = endDate;
    }
}

export class VoucherConditions {
    selectedCampaignId: number;
    selectedCampaignName: string;
    type: string;

    constructor() {
        this.type = VoucherType.ALL
    }
}

export enum VoucherType {
    ALL = "All Types",
    CODES = "Codes",
    OTHERS = "Others"
}

export const promoCSVFields: string[] = ['campaignId', 'campaignName', 'imageUrl', 'affiliateLink', 'categoryIds', 'title', 'description', 'code', 'startDate', 'endDate'];
export const promoCSVColumnNames: string[] = ['Campaign Id', 'Campaign Name', 'Image Url', 'Affiliate Link', 'Categories Name', 'Title', 'Description', 'Code', 'Start Date', 'End Date'];
