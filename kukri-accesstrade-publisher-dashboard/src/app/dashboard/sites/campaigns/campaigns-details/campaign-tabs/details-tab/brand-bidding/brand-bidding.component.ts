import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignService, SiteService, LocalStorageService } from '../../../../../../../shared/services';
import { Campaign } from '../../../../../../../shared/models';
import { campaignStatus } from "../../../../../../../shared/constants";
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component( {
    selector: 'app-brand-bidding',
    templateUrl: './brand-bidding.component.html',
    styleUrls: ['./brand-bidding.component.css']
})
export class BrandBiddingComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;
    campaignId: number;
    currentCampaignStatus: String;

    constructor( protected route: ActivatedRoute,
            protected localStorageService: LocalStorageService,
        private campaignService: CampaignService
        , private siteService: SiteService ) { }

    ngOnInit() {
        this.route.params.subscribe( params => {
            this.campaignId = params['id'];
            if ( this.campaignId ) {
                this.campaignService.findCampaignStatus(this.campaignId)
                .subscribe((currentCampaignStatus: String) => {
                    console.log(currentCampaignStatus);
                    if(currentCampaignStatus == campaignStatus.terminated){
                        this.isFailed = true;
                        this.isLoading = false;
                    }
                    else{
                        
                    }
                }, error => {
                    this.isFailed = true;
                    this.isLoading = false;
                });
            }
        });
    }
}
