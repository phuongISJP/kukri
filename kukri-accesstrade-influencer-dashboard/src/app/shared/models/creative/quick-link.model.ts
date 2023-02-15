export class QuickLink {
    affiliateLink: string;
    trackingTemplate: string;
    finalUrl: string;
    isGoogleAdsUrlsVisible: boolean;
    landingUrl: string;

    constructor( affiliateLink: string = '',
                 trackingTemplate: string = '',
                 finalUrl: string = '',
                 isGoogleAdsUrlsVisible: boolean = false,
                 landingUrl: string = '') {
        this.affiliateLink = affiliateLink;
        this.trackingTemplate = trackingTemplate;
        this.finalUrl = finalUrl;
        this.isGoogleAdsUrlsVisible = isGoogleAdsUrlsVisible;
        this.landingUrl = landingUrl;
    }
}