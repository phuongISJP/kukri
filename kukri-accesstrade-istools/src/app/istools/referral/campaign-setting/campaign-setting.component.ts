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
    componentReference: CampaignSettingBaseComponent;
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
        this.componentReference.selectedCountryCode = countryCode;
        this.componentReference.setCampaignReferralSetting();
        this.componentReference.extractRefereeActions();
    }

    get getSelectedCountryCode() {
        if ( this.componentReference && this.componentReference.selectedCountryCode ) {
            this.selectedCountryCode = this.componentReference.selectedCountryCode;
        } else if ( this.componentReference ) {
            this.componentReference.selectedCountryCode = this.selectedCountryCode;
        }

        return this.selectedCountryCode
    }

    onActivate( componentRef ) {
        this.componentReference = componentRef;
        this.isDetailsPage = this.componentReference instanceof DetailsComponent;
    }
}
