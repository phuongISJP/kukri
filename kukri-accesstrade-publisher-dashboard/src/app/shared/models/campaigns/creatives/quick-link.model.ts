export class QuickLink {
    affiliateLink: string;
    trackingTemplate: string;
    finalUrl: string;

    constructor( affiliateLink: string = '', trackingTemplate: string = '', finalUrl: string = '' ) {
        this.affiliateLink = affiliateLink;
        this.trackingTemplate = trackingTemplate;
        this.finalUrl = finalUrl;
    }
}