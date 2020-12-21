import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { env } from "../../../environments/environment";
import {
    CountryService,
    AffiliationMassRestrictionService
} from '../../shared/services';
import {
    restrictionTypes,
    defaultRestrictionType,
    siteRestrictionType,
    campaignIdsStates
} from '../../shared/constants';
import {
    Country,
    AffiliationMassRestrictionConditions,
    AffiliationMassRestrictionResponse
} from '../../shared/models';
import { Observable, forkJoin } from "rxjs";

@Component( {
    selector: 'app-affiliation-mass-restriction',
    templateUrl: './affiliation-mass-restriction.component.html'
})

export class AffiliationMassRestrictionComponent implements OnInit {

    isLoading: boolean;
    countries: Country[] = [];
    selectedCountryCode: string = "";
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;

    conditions = new AffiliationMassRestrictionConditions();
    campaignIdsStates = campaignIdsStates;
    restrictionTypes = restrictionTypes;
    defaultRestrictionType = defaultRestrictionType;
    siteRestrictionType = siteRestrictionType;

    affiliationMass = new AffiliationMassRestrictionResponse();
    successMessage: string = '';
    errorMessage: string = '';
    errorAlertSwitch: boolean = false;
    successAlertSwitch: boolean = false;
    invalidCampaignIds: string[] = [];
    invalidPublisherIds: string[] = [];
    invalidSiteIds: string[] = [];

    constructor(
        private countryService: CountryService,
        private affiliationService: AffiliationMassRestrictionService ) { }

    ngOnInit(): void {
        this.initCountryCode();
        this.initDefaultCondition();
    }

    initCountryCode(): void {
        this.isLoading = true;
        const countriesIndex: number = 0;
        const countryCodeIndex: number = 1;
        forkJoin( [this.countryService.getActiveCountries(), this.countryService.getStaffCountryCode()] )
            .subscribe(
            ( responseData: any[] ) => {
                this.countries = responseData[countriesIndex];
                this.selectedCountryCode = responseData[countryCodeIndex];
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
            )
    }

    initDefaultCondition(): void {
        this.conditions.campaignIds = '';
        this.conditions.publisherIds = '';
        this.conditions.siteIds = '';
        this.conditions.includeCampaignIdsFlag = true;
        this.conditions.restrictionType = this.defaultRestrictionType;
    }

    register() {
        this.invalidCampaignIds = this.findInvalidIds( this.conditions.campaignIds );
        this.invalidPublisherIds = this.findInvalidIds( this.conditions.publisherIds );
        this.invalidSiteIds = this.findInvalidIds( this.conditions.siteIds );
        if ( this.isValidData() ) {
            this.conditions.countryCode = this.selectedCountryCode;
            this.processInsertion();
        }
    }

    processInsertion() {
        this.isLoading = true;
        this.successMessage = '';
        this.errorMessage = '';
        this.affiliationService.insertAffiliationMassRestriction( this.conditions )
            .subscribe(( response: HttpResponse<any> ) => {
                this.affiliationMass = response.body;
                this.invalidCampaignIds = this.affiliationMass.invalidCampaignIds;
                this.invalidPublisherIds = this.affiliationMass.invalidPublisherIds;
                this.invalidSiteIds = this.affiliationMass.invalidSiteIds;
                this.showSuccessfulMessage();
                this.isLoading = false;
            },
            error => {
                this.errorMessage = 'Failed to restrict affiliation.';
                this.errorAlertSwitch = !this.errorAlertSwitch;
                this.isLoading = false;
            });
    }

    formatPublisherIds(): void {
        this.invalidPublisherIds = [];
        this.conditions.publisherIds = this.getTrimIds( this.conditions.publisherIds );
    }

    formatSiteIds(): void {
        this.invalidSiteIds = [];
        this.conditions.siteIds = this.getTrimIds( this.conditions.siteIds );
    }

    formatCampaignIds(): void {
        this.invalidCampaignIds = [];
        this.conditions.campaignIds = this.getTrimIds( this.conditions.campaignIds );
    }

    isValidData(): boolean {
        if ( this.conditions.campaignIds && this.invalidCampaignIds.length == 0 ) {
            return true;
        }
        if ( this.conditions.restrictionType == this.defaultRestrictionType ) {
            return this.conditions.publisherIds && this.invalidPublisherIds.length == 0;
        } else {
            return this.conditions.siteIds && this.invalidSiteIds.length == 0;
        }
    }

    getTrimIds( ids: string ): string {
        return this.getIdsBy( ids ).map( id => id.trim() ).filter( id => id ).join( "\n" );
    }

    getIdsBy( ids: string ): string[] {
        return ids.split( "\n" );
    }

    findInvalidIds( ids: string ): string[] {
        return this.getIdsBy( ids ).filter( id => !this.isNumber( id ) );
    }

    isNumber( value: string ): boolean {
        const trimValue = value.trim();
        return trimValue && Number.isInteger( +trimValue );
    }

    showSuccessfulMessage(): void {
        if ( this.invalidCampaignIds.length == 0 && this.invalidPublisherIds.length == 0 && this.invalidSiteIds.length == 0 ) {
            this.successMessage = 'Successfully';
            this.successAlertSwitch = !this.successAlertSwitch;
        }
    }
}
