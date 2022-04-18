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
import { CreativeService, SiteService } from '../../../../shared/services';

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
        protected creativeService: CreativeService,
        protected siteService: SiteService ) { }

    ngOnInit() {
        this.isLoading = true;
        this.route.params.subscribe( parameters => {
            this.campaignId = parameters['campaignId'];
            this.creativeGroupId = parameters['creativeGroupId'];
            this.creativeTabName = parameters['tab'];
console.log( this.creativeTabName );
            if ( this.campaignId && this.creativeGroupId && this.creativeTabName ) {
                this.creativeService.listBanners( this.siteService.getCurrentSiteId(), this.campaignId )
                    .subscribe( ( creativeGroups: BannerGroup[] ) => {
                        this.creativeGroups = creativeGroups;
                        this.creativeGroup = this.creativeGroups.find( creativeGroups => creativeGroups.id == this.creativeGroupId );
                        this.mainCreative = this.creativeGroup.creatives[0];
                        this.isLoading = false;
                    }, error => {
                        this.isFailed = true;
                        this.isLoading = false;
                    });
            }
        });

    }
}
