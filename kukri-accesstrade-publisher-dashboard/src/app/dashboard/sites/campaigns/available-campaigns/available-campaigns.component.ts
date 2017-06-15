import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Campaign } from '../../../../shared/models';
import { CampaignService, SiteService, CampaignTabService } from '../../../../shared/services';
import { selfConversionRestriction, campaignTab } from '../../../../shared/constants';
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'available-campaigns.component.html'
})

export class AvailableCampaignsComponent {
    selfConversionRestriction: any = selfConversionRestriction;
    campaignTab: any = campaignTab;
    campaigns: Campaign[] = [];
    keyword: string;
    isLoading: boolean;
    isFailed: boolean;
    isApplied: boolean;

    constructor(
        private campaignTabService: CampaignTabService,
        private router: Router,
        private route: ActivatedRoute,
        private campaignService: CampaignService,
        private siteService: SiteService,
        private translate: TranslateService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.route.params.subscribe( params => {
            let campaignId: number = parseInt( params['id'] );
            let keyword = params['name'];
            
            this.campaignService.listUnaffiliatedCampaigns( this.siteService.getCurrentSiteId() ).subscribe(
                ( response: any ) => {
                    this.campaigns = response.content;
                    
                    if ( campaignId && keyword ) {
                        this.showCampaign( campaignId, keyword, this.campaignTab.details );
                    }
                    
                    this.isLoading = false;
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        });
    }

    apply() {
        this.isLoading = true;
        this.isApplied = false;
        this.isFailed = false;

        let siteId = this.siteService.getCurrentSiteId();
        let selectedCampaignIds: number[] = [];

        for ( let i: number = 0; i < this.campaigns.length; i++ ) {
            if ( this.campaigns[i].isSelected ) {
                selectedCampaignIds.push( this.campaigns[i].id );
            }
        }

        this.campaignService.applyCampaigns( siteId, selectedCampaignIds ).subscribe(
            ( isApplied: boolean ) => {
                if ( isApplied ) {
                    this.isApplied = isApplied;
                    this.ngOnInit();
                } else {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    showCampaign( id: number, name: string, tab: string ) {
        this.campaignTabService.selectCampaign( id, name, tab );
    }
}