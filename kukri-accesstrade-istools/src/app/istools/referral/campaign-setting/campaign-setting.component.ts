import { Component, OnInit } from '@angular/core';
import { Country } from "../../../shared/models/common/country.model";
import { env } from "../../../../environments/environment";
import { CampaignSettingBaseComponent } from "./campaign-setting.base.component";
import { DetailsComponent } from "./details/details.component";

@Component( {
    selector: 'referral-campaign-setting',
    templateUrl: './campaign-setting.component.html'
} )
export class CampaignSettingComponent implements OnInit {

    countries: Country[] = [];
    componentRef: CampaignSettingBaseComponent;
    selectedCountryCode: string = 'ID';

    isDetailsPage: boolean = true;
    isLoading: boolean;
    isFailed: boolean = false;
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;

    constructor() {
    }

    ngOnInit() {

        this.getCountries();
    }

    getCountries() {
        this.countries = [
            { name: 'Indonesia', code: 'ID', zoneId: '' },
            { name: 'Malaysia', code: 'MY', zoneId: '' },
            { name: 'Singapore', code: 'SG', zoneId: '' }
        ]
    }

    selectCountryTab( countryCode: string ) {
        this.componentRef.selectedCountryCode = countryCode;
        this.componentRef.setContents();
    }

    get getSelectedCountryCode() {
        if ( this.componentRef && this.componentRef.selectedCountryCode ) {
            this.selectedCountryCode = this.componentRef.selectedCountryCode;
        } else {
            this.componentRef.selectedCountryCode = this.selectedCountryCode;
        }

        return this.selectedCountryCode
    }

    onActivate( componentRef ) {
        this.componentRef = componentRef;
        this.isDetailsPage = this.componentRef instanceof DetailsComponent;
    }
}
