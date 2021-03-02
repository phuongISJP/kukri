export class SettingsDetails {

    campaignName: string;
    state: string;
    brandName: string;

    constructor( campaignName: string, state: string, brandName: string ) {
        this.campaignName = campaignName;
        this.state = state;
        this.brandName = brandName;
    }
}