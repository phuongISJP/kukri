export class CreativeLinks{
    public title:string;
    public affiliateLink: string;
    public textLink: string;
    public imageLink: string;
    public trackingTemplate: string;
    public finalUrl: string;
    public isGoogleAdsUrlsVisible: boolean;
    public isCjAffiliateCampaign: boolean;
    public landingUrl: string;
    public imageUrl : string;
    public creativeType: number;

    constructor( title: string = '', affiliateLink: string = '', textLink: string = '',
        imageLink: string = '', trackingTemplate: string = '',
        finalUrl: string = '', isGoogleAdsUrlsVisible: boolean = false, isCjAffiliateCampaign: boolean = false,
        imageUrl: string = '', landingUrl: string = '', creativeType: number = 11 ) {
        this.title = title;
        this.affiliateLink = affiliateLink;
        this.textLink = textLink;
        this.imageLink = imageLink;
        this.trackingTemplate = trackingTemplate;
        this.finalUrl = finalUrl;
        this.isGoogleAdsUrlsVisible = isGoogleAdsUrlsVisible;
        this.isCjAffiliateCampaign = isCjAffiliateCampaign;
        this.landingUrl = landingUrl;
        this.imageUrl = imageUrl;
        this.creativeType = creativeType;
    }
}
