import { Component, OnInit } from '@angular/core';
import { Country } from "../../../shared/models/common/";
import { env } from "../../../../environments/environment";
import { CampaignSettingBaseComponent } from "./campaign-setting.base.component";
import { DetailsComponent } from "./details/details.component";
import { CountryService, PermissionService } from "../../../shared/services/";
import { Permissions } from "../../../shared/constants/";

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

    constructor( private countryService: CountryService, private permissionService: PermissionService ) {
    }

    ngOnInit() {
        this.permissionService.hasPermission( Permissions.campaignReferralSettingShow ).subscribe(
            hasPermission => {
                if ( hasPermission ) {
                    this.getPermittedCountries();
                }
            }
        );
    }

    getPermittedCountries(): void {
        this.isLoading = true;
        this.isFailed = false;
        this.countryService.getPermittedCountries().subscribe(
            ( countries ) => {
                this.countries = countries;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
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
