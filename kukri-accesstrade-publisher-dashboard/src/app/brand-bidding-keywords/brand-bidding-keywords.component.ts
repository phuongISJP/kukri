import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignService, SiteService, LocalStorageService } from '../shared/services';
import { Campaign, BrandBidding } from '../shared/models';
import { campaignStatus } from "../shared/constants";
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component( {
    selector: 'app-brand-bidding-keywords',
    templateUrl: './brand-bidding-keywords.component.html',
    styleUrls: ['./brand-bidding-keywords.component.css']
})
export class BrandBiddingKeywordsComponent implements OnInit {

    isLoading: boolean = false;
    isFailed: boolean = false;
    errorMessage: string = "";
    currentCampaignStatus: string;
    campaignId: number;
    campaign: Campaign;
    brandBiddingkeywords: string = "";
    noImagePath = 'assets/images/no-image.png';
    terminatedCampaignErrorMessage: string = 'Currently campaign is terminated.';
    emptyKeywordsErrorMessage: string = 'Currently no protected keywords added for the campaign.';
    failedToShowErrorMessage: string = 'Failed to show Brand Bidding keywords. Please try again.';

    constructor( protected route: ActivatedRoute,
        protected localStorageService: LocalStorageService,
        private campaignService: CampaignService
        , private siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( params => {
            this.campaignId = params['id'];
            if ( this.campaignId ) {
                this.campaignService.getCampaignDetails( this.siteService.getCurrentSiteId(), this.campaignId )
                    .subscribe(( campaign: Campaign ) => {
                        this.campaign = campaign;
                        if ( this.campaign.campaignStatus == campaignStatus.terminated ) {
                            this.errorMessage = this.terminatedCampaignErrorMessage;
                            this.isFailed = true;
                            this.isLoading = false;
                        }
                        else {
                            this.campaignService.getBrandBiddingKeyordsBy( this.campaignId )
                                .subscribe(( brandBidding: BrandBidding ) => {
                                    this.brandBiddingkeywords = brandBidding.keywords.toString();
                                    this.isLoading = false;
                                }, error => {
                                    this.errorMessage = this.emptyKeywordsErrorMessage;
                                    this.isLoading = false;
                                    this.isFailed = true;
                                });
                        }
                    }, error => {
                        this.errorMessage = this.failedToShowErrorMessage;
                        this.isFailed = true;
                        this.isLoading = false;
                    });
            }
        });
    }
}
