import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CampaignService, SiteService } from '../shared/services';
import { Campaign, BrandBidding } from '../shared/models';
import { campaignStatus } from "../shared/constants";

@Component( {
    selector: 'app-brand-bidding-keywords',
    templateUrl: './brand-bidding-keywords.component.html',
    styleUrls: ['./brand-bidding-keywords.component.css']
})
export class BrandBiddingKeywordsComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;
    campaignId: number;
    campaign: Campaign;
    brandBiddingKeywords: string = "";
    noImagePath = 'assets/images/no-image.png';
    errorMessage: string = "";

    constructor( protected route: ActivatedRoute,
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
                            this.updateFailedMessageAndStatusBy( 'Currently campaign is terminated.' );
                        }
                        else {
                            this.findBrandBiddingKeywords();
                        }
                    }, error => {
                        this.updateFailedMessageAndStatusBy( 'Failed to show Brand Bidding keywords. Please try again.' );
                    });
            }
        });
    }

    findBrandBiddingKeywords() {
        this.campaignService.getBrandBiddingKeywordsBy( this.campaignId )
            .subscribe(( brandBidding: BrandBidding ) => {
                this.brandBiddingKeywords = brandBidding.keywords.toString();
                this.isLoading = false;
            }, error => {
                this.updateFailedMessageAndStatusBy( 'Currently no protected keywords added for the campaign.' );
            });
    }

    updateFailedMessageAndStatusBy( message: string ) {
        this.errorMessage = message;
        this.isFailed = true;
        this.isLoading = false;
    }
}
