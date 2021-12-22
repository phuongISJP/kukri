import { Component, ComponentFactoryResolver } from '@angular/core';
import { HttpErrorResponse } from "@angular/common/http";
import { ActivatedRoute, Router } from "@angular/router";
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
    isFailed: boolean;
    isUpsert: boolean = false;

    hasCampaignChildren: boolean = false;
    hasSearchCampaignButton: boolean = true;
    campaignPlaceHolder: string = 'search campaigns by name';

    searchedCampaignNames: any = [];
    searchedCampaignNames0: Item[] = [];
    searchedCampaignNames1: Item[] = [];
    searchedCampaignNames2: Item[] = [];
    searchedCampaignNames3: Item[] = [];
    searchedCampaignNames4: Item[] = [];
    searchedCampaignNames5: Item[] = [];

    selectedCampaignNames: any = [];
    selectedCampaignNames0: Item[] = [];
    selectedCampaignNames1: Item[] = [];
    selectedCampaignNames2: Item[] = [];
    selectedCampaignNames3: Item[] = [];
    selectedCampaignNames4: Item[] = [];
    selectedCampaignNames5: Item[] = [];

    campaignElementId0: string = 'merchantCampaignMultiSelectId0';
    campaignElementId1: string = 'merchantCampaignMultiSelectId2';
    campaignElementId2: string = 'merchantCampaignMultiSelectId3';
    campaignElementId3: string = 'merchantCampaignMultiSelectId4';
    campaignElementId4: string = 'merchantCampaignMultiSelectId5';
    campaignElementId5: string = 'merchantCampaignMultiSelectId6';

    inputConditions: string[] = [];

    constructor(
        protected route: ActivatedRoute,
        protected campaignService: CampaignService,
        protected router: Router ){
    }

    ngOnInit() {
        this.selectedCampaignNames = {
            0: { 'campaignNames': this.selectedCampaignNames0 },
            1: { 'campaignNames': this.selectedCampaignNames1 },
            2: { 'campaignNames': this.selectedCampaignNames2 },
            3: { 'campaignNames': this.selectedCampaignNames3 },
            4: { 'campaignNames': this.selectedCampaignNames4 },
            5: { 'campaignNames': this.selectedCampaignNames5 }
        };
        this.featuredCampaigns.forEach( ( featuredCampaign, index ) => {
            if (featuredCampaign.campaignName != '') {
               this.selectedCampaignNames[index].campaignNames.push(
                       new Item( featuredCampaign.campaignName, featuredCampaign.campaignId ) );
           }
       });
        this.searchedCampaignNames = {
            0: { 'campaignNames': this.searchedCampaignNames0 },
            1: { 'campaignNames': this.searchedCampaignNames1 },
            2: { 'campaignNames': this.searchedCampaignNames2 },
            3: { 'campaignNames': this.searchedCampaignNames3 },
            4: { 'campaignNames': this.searchedCampaignNames4 },
            5: { 'campaignNames': this.searchedCampaignNames5 }
        };
        for ( let i = 0; i < this.maxCampaignNamesSize; i++ ) {
            this.inputConditions.push('');
        }
    }

    onCampaignChanged( selectedCampaignNames: Item[], index: number ): void {
        this.selectedCampaignNames[index].campaignNames
        if ( this.selectedCampaignNames[index].campaignNames.length == 0 ) {
            this.selectedCampaignNames[index].campaignNames = selectedCampaignNames;
        } else {
            if ( selectedCampaignNames.length != 0 ) {
                if( this.selectedCampaignNames[index].campaignNames[0].value != selectedCampaignNames[1].value) {
                    this.selectedCampaignNames[index].campaignNames[0].value = selectedCampaignNames[1].value;
                    this.selectedCampaignNames[index].campaignNames[0].name = selectedCampaignNames[1].name;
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
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    upsertFeaturedCampaign() {
        this.isLoading = true;
        let featuredCampaignIds: number[] = [];
        for (let i = 0; i < this.maxCampaignNamesSize; i++ ) {
            if ( this.selectedCampaignNames[i].campaignNames[0] != undefined ) {
                featuredCampaignIds.push( this.selectedCampaignNames[i].campaignNames[0].value );
            }
        }
        this.campaignService.upsertFeaturedCampaigns( featuredCampaignIds, this.selectedCountryCode ).subscribe(
            isUpsert => {
                if ( !isUpsert ) {
                    this.isUpsert = false;
                }
                this.isLoading = false;
            },
            ( error: HttpErrorResponse ) => {
                this.isUpsert = false;
                this.isLoading = false;
            }
        );
        this.route.params.subscribe(
            parameter => {
                this.router.navigate( ['../../detail', this.selectedCountryCode ], { relativeTo: this.route } );
            }
        );
    }
}
