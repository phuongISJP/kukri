export class SettingsDetails {

    campaignName: string;
    state: string;
    brandName: string;
    callToActionButtonName: string;
    format: string;
    campaignDescription: string;
    constructor( campaignName: string, state: string, brandName: string, callToActionButtonName: string, format: string, campaignDescription: string ) {
        this.campaignName = campaignName;
        this.state = state;
        this.brandName = brandName;
        this.callToActionButtonName = callToActionButtonName;
        this.format = format;
        this.campaignDescription = campaignDescription;
    }
}