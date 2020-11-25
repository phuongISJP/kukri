export class SettingsDetails {

    state: string;
    brandName: string;

    constructor( state: string = '', brandName: string = '' ) {
    
        this.state = state;
        this.brandName = brandName;
    }
}