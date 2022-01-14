import { Component } from '@angular/core';
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { Item } from '../../../../shared/models';
import { FeaturedCampaign } from '../../../../shared/models/';
import { CampaignService } from "../../../../shared/services/";

@Component( {
    templateUrl: './edit-tab.component.html',
    styleUrls: [ '../../base-component/base-style.css' ]
} )
export class EditTabComponent {

    maxCampaignNamesSize: number = 6;
    upsertErrorMessage: string = 'Failed to upsert featured campaigns. Please try again.';

    featuredCampaigns: FeaturedCampaign[] = [];
    selectedCountryCode: string = '';
    isLoading: boolean = false;
    errorMessage: string = '';

    hasCampaignChildren: boolean = false;
    hasSearchCampaignButton: boolean = true;
    campaignPlaceHolder: string = 'search campaigns by name';

    searchedCampaignNames: any = [];
    selectedCampaignNames: any = [];

    inputConditions: string[] = [];

    constructor(
        protected campaignService: CampaignService,
        protected router: Router ){
    }

    ngOnInit() {
        this.loadSelectedCampaigns();
        this.initSearchedCampaigns();
    }

    loadSelectedCampaigns() {
        this.selectedCampaignNames = {
            0: { 'campaignNames': [] },
            1: { 'campaignNames': [] },
            2: { 'campaignNames': [] },
            3: { 'campaignNames': [] },
            4: { 'campaignNames': [] },
            5: { 'campaignNames': [] }
        };
        this.featuredCampaigns.forEach( (featuredCampaign, index)  => {
            if (featuredCampaign.campaignName != '') {
                this.selectedCampaignNames[index].campaignNames.push(
                        new Item( featuredCampaign.campaignName, featuredCampaign.campaignId ) );
            }
        });
    }
    
    initSearchedCampaigns() {
        this.searchedCampaignNames = {
            0: { 'campaignNames': [] },
            1: { 'campaignNames': [] },
            2: { 'campaignNames': [] },
            3: { 'campaignNames': [] },
            4: { 'campaignNames': [] },
            5: { 'campaignNames': [] }
        };
        for ( let i = 0; i < this.maxCampaignNamesSize; i++ ) {
            this.inputConditions.push( '' );
        }
    }

    onCampaignChanged( selectedCampaignNames: Item[], index: number ): void {
        if ( this.selectedCampaignNames[index].campaignNames.length == 0 ) {
            this.selectedCampaignNames[index].campaignNames = [
                new Item( this.getSelectedCampaignName( selectedCampaignNames[0].value, selectedCampaignNames[0].name ),
                    selectedCampaignNames[0].value )
            ];
        } else {
            if ( selectedCampaignNames.length != 0 ) {
                if( this.selectedCampaignNames[index].campaignNames[0].value != selectedCampaignNames[1].value ) {
                    this.selectedCampaignNames[index].campaignNames[0].value = selectedCampaignNames[1].value;
                    this.selectedCampaignNames[index].campaignNames[0].name = this.getSelectedCampaignName( selectedCampaignNames[1].value, selectedCampaignNames[1].name );
                }
            } else {
                this.selectedCampaignNames[index].campaignNames = [];
            }
        }
    }

    loadCampaigns( inputCondition: string, index: number ): void {
        this.isLoading = true;
        this.inputConditions[index] = inputCondition;
        this.campaignService.getCampaigns( inputCondition, this.selectedCountryCode )
            .subscribe( campaignNames => {
                this.searchedCampaignNames[index].campaignNames = campaignNames;
                this.isLoading = false;
            },
            ( error: HttpErrorResponse ) => {
                this.isLoading = false;
            });
    }

    upsertFeaturedCampaign() {
        this.isLoading = true;
        this.errorMessage = this.upsertErrorMessage;
        let featuredCampaignIds: number[] = [];
        for (let i = 0; i < this.maxCampaignNamesSize; i++ ) {
            if ( this.selectedCampaignNames[i].campaignNames[0] != undefined ) {
                featuredCampaignIds.push( this.selectedCampaignNames[i].campaignNames[0].value );
            }
        }
        this.campaignService.upsertFeaturedCampaigns( featuredCampaignIds, this.selectedCountryCode ).subscribe(
            isUpsert => {
                this.isLoading = false;
                if ( isUpsert ) {
                    this.moveDetailPage();
                    this.errorMessage = '';
                } 
            },
            ( error: HttpErrorResponse ) => {
                this.isLoading = false;
            }
        );
    }

    moveDetailPage( event: Event = null ) {
        if ( event != null && event.type == 'click') {
            return;
        }
        this.router.navigate( ['istools/featured-campaign/detail'], { queryParams: { countryCode: this.selectedCountryCode } } );
    }

    private getSelectedCampaignName( campaignId: number | string, campaignName: string ): string {
        return '[' + campaignId + '] ' + campaignName;
    }
}
