export class SettingsDetails {

    campaignName: string;
    state: string;
    brandName: string;
    callToActionButtonName: string;
    constructor( campaignName: string, state: string, brandName: string, callToActionButtonName: string) {
        this.campaignName = campaignName;
        this.state = state;
        this.brandName = brandName;
        this.callToActionButtonName = callToActionButtonName;
    }
}