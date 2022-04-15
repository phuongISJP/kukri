import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { affiliationStatus, campaignTabName, rewardType } from '../../../../shared/constants';
import {
    Banner,
    BannerGroup,
    Campaign,
    CreativeLinks,
    Item,
    ItemGroup,
    Reward,
    VoucherConditions
} from '../../../../shared/models';
import { CampaignService, CreativeService, SiteService } from '../../../../shared/services';

@Component({
  selector: 'app-campaigns-details',
  templateUrl: './creative-details.component.html',
  styleUrls: ['./creative-details.component.css']
})
export class CreativeDetailsComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;

    campaignId: number;
    creativeGroupId: number;
    creativeTabName: string = '';

    creativeGroup: BannerGroup;
    creativeGroups: BannerGroup[];
    mainCreative: Banner;

    constructor(
        protected route: ActivatedRoute,
        protected campaignService: CampaignService,
        protected creativeService: CreativeService,
        protected siteService: SiteService ) { }

    ngOnInit() {
console.log('CreativeDetailsComponent');
        this.isLoading = true;
        this.route.params.subscribe( params => {
            this.campaignId = params['campaignId'];
            this.creativeGroupId = params['creativeGroupId'];
            this.creativeTabName = params['tab'];
            if ( this.campaignId && this.creativeGroupId && this.creativeTabName ) {
                this.creativeService.listBanners( this.siteService.getCurrentSiteId(), this.campaignId )
                    .subscribe( ( creativeGroups: BannerGroup[] ) => {
                        this.creativeGroups = creativeGroups;
                        this.creativeGroup = this.creativeGroups.find( creativeGroups => creativeGroups.id == this.creativeGroupId );
                        this.mainCreative = this.creativeGroup.creatives[0];
                        this.isLoading = false;
console.log(this.campaignId);
console.log(this.mainCreative);
                    }, error => {
                        this.isFailed = true;
                        this.isLoading = false;
                    });
            }
        });
    }
}
