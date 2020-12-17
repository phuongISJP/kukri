import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { env } from "../../../../environments/environment";
import {
    CountryService,
    AffiliationMassRestrictionService
} from '../../../shared/services';
import {
    restrictionTypes,
    restrictionTypeDefault,
    restrictionTypeSite
} from '../../../shared/constants';
import {
    Country,
    AffiliationMassRestrictionConditions,
    AffiliationMassRestrictionResponse
} from '../../../shared/models';
import { Observable, forkJoin } from "rxjs";

@Component( {
    templateUrl: './affiliation-mass-restriction.component.html'
})

export class AffiliationMassRestrictionComponent implements OnInit {

    isLoading: boolean;
    countries: Country[] = [];
    selectedCountryCode: string = "";
    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;

    conditions = new AffiliationMassRestrictionConditions();
    restrictionTypes = restrictionTypes;
    restrictionTypeDefault = restrictionTypeDefault;
    restrictionTypeSite = restrictionTypeSite;

    affiliationMass = new AffiliationMassRestrictionResponse();
    successMessage: string = '';
    errorMessage: string = '';
    errorAlertSwitch: boolean = false;
    successAlertSwitch: boolean = false;
    invalidCampaignIds: string[] = [];
    invalidPublisherIds: string[] = [];
    invalidSiteIds: string[] = [];

    constructor(
        protected countryService: CountryService,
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
        this.conditions.includeCampaignIds = true;
        this.conditions.restrictionType = this.restrictionTypeDefault;
    }

    register() {
        this.invalidCampaignIds = this.findInvalidIds( this.conditions.campaignIds );
        this.invalidPublisherIds = this.findInvalidIds( this.conditions.publisherIds );
        this.invalidSiteIds = this.findInvalidIds( this.conditions.siteIds );
        if ( this.isInvalidPublisherIds() || this.isInvalidSiteIds() ) {
            return;
        }
        this.conditions.countryCode = this.selectedCountryCode;
        this.processInsertion();
    }

    processInsertion() {
        this.isLoading = true;
        this.successMessage = '';
        this.errorMessage = '';
        this.affiliationService.insertAffiliationMassRestriction( this.conditions )
            .subscribe(( response: HttpResponse<any> ) => {
                this.affiliationMass = response.body;
                this.invalidCampaignIds = this.affiliationMass.campaignIds;
                this.invalidPublisherIds = this.affiliationMass.publisherIds;
                this.invalidSiteIds = this.affiliationMass.siteIds;
                this.setSuccesMessage();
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

    isInvalidPublisherIds() {
        return this.conditions.restrictionType == this.restrictionTypeDefault
            && ( !this.conditions.campaignIds || !this.conditions.publisherIds
                || this.existInvalidIds( this.invalidCampaignIds, this.invalidPublisherIds ) );
    }

    isInvalidSiteIds() {
        return this.conditions.restrictionType == this.restrictionTypeSite
            && ( !this.conditions.campaignIds || !this.conditions.siteIds
                || this.existInvalidIds( this.invalidCampaignIds, this.invalidSiteIds ) );
    }
    
    existInvalidIds(...ids: string[][]){
        return ids[0].length > 0 || ids[1].length > 0;
    }

    getTrimIds( ids: string ): string {
        return this.getIdsBy( ids ).map( id => id.trim() ).filter( id => id ).join( "\n" );
    }

    getIdsBy( ids: string ): string[] {
        return ids.split( "\n" );
    }

    findInvalidIds( ids: string ): string[] {
        return this.getIdsBy( ids ).filter( id => !this.isValid( id ) );
    }

    isValid( id: string ): boolean {
        const regex = '(^$|^\\d+$)';
        const reg = new RegExp( regex );
        if ( !reg.test( id ) ) {
            return false;
        };
        return true;
    }

    setSuccesMessage() {
        if ( this.invalidCampaignIds.length == 0 && this.invalidPublisherIds.length == 0 && this.invalidSiteIds.length == 0 ) {
            this.successMessage = 'Successfully';
            this.successAlertSwitch = !this.successAlertSwitch;
        }
    }
}
