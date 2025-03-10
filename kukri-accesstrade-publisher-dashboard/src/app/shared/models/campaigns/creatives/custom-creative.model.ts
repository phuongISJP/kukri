import { Item } from '../../common';
import { SubId } from "../../account-settings";

export class CustomCreative {
    id: number;
    name: string;
    landingUrl: string;
    imageUrl: string;
    anchorText: string;
    preview: string;
    affiliateLink: string;
    textLink: string;
    imageLink: string;
    subIds: SubId[] = [];
    trackingTemplate: string;
    finalUrl: string;
    isGoogleAdsUrlsVisible: boolean;
    selectedOriginalCreative: Item;
    isQuickLink: boolean;
    isDisplayCreativeLinks: boolean;
    campaignName: string;
    campaignId: number;
    landingUrls: string[];
    siteId: number;
    createdOn: string;
    isNew?: boolean;
    autoOpenCreated?: boolean;
    status: boolean;
    reason: string;
    isCjAffiliateCampaign?: boolean;

    constructor( landingUrl: string = '', imageUrl: string = '', anchorText: string = '',
                 selectedOriginalCreative: Item = null, isGoogleAdsUrlsVisible: boolean = false,
                 isQuickLink: boolean = false, isDisplayCreativeLinks: boolean = false,
                 createdOn: string = '', name: string = '') {
        this.landingUrl = landingUrl;
        this.imageUrl = imageUrl;
        this.anchorText = anchorText;
        this.isGoogleAdsUrlsVisible = isGoogleAdsUrlsVisible;
        this.selectedOriginalCreative = selectedOriginalCreative;
        this.isQuickLink = isQuickLink;
        this.isDisplayCreativeLinks = isDisplayCreativeLinks;
        this.createdOn = createdOn;
        this.name = name;
    }
}

export class LastedCreativeId {
    constructor(
        public creativeId?: number,
        public campaignId?: number,
    ) {
    }
}

export class DownloadCreative {
    constructor(
        public property?: number,
        public campaignName?: string,
        public creativeId?: number,
        public creativeName?: string,
        public affiliateLink?: string,
        public landingUrl?: string,
        public imageUrl?: string,
        public bannerLinkCode?: string,
        public anchorText?: string,
        public trackingTemplate?: string,
        public finalUrl?: string,
        public subIds?: string,
    ) {
    }
}

export class DownloadCreativeRow {
    constructor(
        public status?: string,
        public reason?: string,
        public property?: number,
        public campaignName?: string,
        public creativeId?: number,
        public creativeName?: string,
        public affiliateLink?: string,
        public landingUrl?: string,
        public imageUrl?: string,
        public bannerLinkCode?: string,
        public anchorText?: string,
        public trackingTemplate?: string,
        public finalUrl?: string,
        public subIds?: string,
    ) {
    }
}

export class CustomCreativeData {
    content: CustomCreative[];
    totalItems: number;

    constructor( content: CustomCreative[], totalItems: number ) {
        this.content = content;
        this.totalItems = totalItems;
    }
}
