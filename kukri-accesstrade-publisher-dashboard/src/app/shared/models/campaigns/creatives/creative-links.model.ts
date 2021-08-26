export class CreativeLinks{
    public title:string;
    public affiliateLink: string;
    public textLink: string;
    public imageLink: string;
    public trackingTemplate: string;
    public finalUrl: string;
    public isGoogleAdsUrlsVisible: boolean;
    public isCjAffiliateCampaign: boolean;

    constructor( title: string = '', affiliateLink: string = '', textLink: string = '',
        imageLink: string = '', trackingTemplate: string = '',
        finalUrl: string = '', isGoogleAdsUrlsVisible: boolean = false, isCjAffiliateCampaign: boolean = false) {
        this.title = title;
        this.affiliateLink = affiliateLink;
        this.textLink = textLink;
        this.imageLink = imageLink;
        this.trackingTemplate = trackingTemplate;
        this.finalUrl = finalUrl
        this.isGoogleAdsUrlsVisible = isGoogleAdsUrlsVisible;
        this.isCjAffiliateCampaign = isCjAffiliateCampaign;
    }
}
