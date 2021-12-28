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

    featuredCampaigns: FeaturedCampaign[] = [];
    selectedCountryCode: string = "";
    isLoading: boolean = false;
    isUpsert: boolean = false;

    hasCampaignChildren: boolean = false;
    hasSearchCampaignButton: boolean = true;
    campaignPlaceHolder: string = 'search campaigns by name';

    searchedCampaignNames: any = [];
    selectedCampaignNames: any = [];

    campaignElementId0: string = 'merchantCampaignMultiSelectId0';
    campaignElementId1: string = 'merchantCampaignMultiSelectId2';
    campaignElementId2: string = 'merchantCampaignMultiSelectId3';
    campaignElementId3: string = 'merchantCampaignMultiSelectId4';
    campaignElementId4: string = 'merchantCampaignMultiSelectId5';
    campaignElementId5: string = 'merchantCampaignMultiSelectId6';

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
        let selectedCampaignNames0: Item[] = [];
        let selectedCampaignNames1: Item[] = [];
        let selectedCampaignNames2: Item[] = [];
        let selectedCampaignNames3: Item[] = [];
        let selectedCampaignNames4: Item[] = [];
        let selectedCampaignNames5: Item[] = [];

        this.selectedCampaignNames = {
            0: { 'campaignNames': selectedCampaignNames0 },
            1: { 'campaignNames': selectedCampaignNames1 },
            2: { 'campaignNames': selectedCampaignNames2 },
            3: { 'campaignNames': selectedCampaignNames3 },
            4: { 'campaignNames': selectedCampaignNames4 },
            5: { 'campaignNames': selectedCampaignNames5 }
        };
        this.featuredCampaigns.forEach( (featuredCampaign, index)  => {
            if (featuredCampaign.campaignName != '') {
                this.selectedCampaignNames[index].campaignNames.push(
                        new Item( featuredCampaign.campaignName, featuredCampaign.campaignId ) );
            }
        });
    }
    
    initSearchedCampaigns() {
        let searchedCampaignNames0: Item[] = [];
        let searchedCampaignNames1: Item[] = [];
        let searchedCampaignNames2: Item[] = [];
        let searchedCampaignNames3: Item[] = [];
        let searchedCampaignNames4: Item[] = [];
        let searchedCampaignNames5: Item[] = [];

        this.searchedCampaignNames = {
            0: { 'campaignNames': searchedCampaignNames0 },
            1: { 'campaignNames': searchedCampaignNames1 },
            2: { 'campaignNames': searchedCampaignNames2 },
            3: { 'campaignNames': searchedCampaignNames3 },
            4: { 'campaignNames': searchedCampaignNames4 },
            5: { 'campaignNames': searchedCampaignNames5 }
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
        this.isUpsert = true;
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
                } else {
                    this.isUpsert = false;
                }
            },
            ( error: HttpErrorResponse ) => {
                this.isUpsert = false;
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
