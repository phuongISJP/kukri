import { Component, Input, OnInit } from '@angular/core';

import { Banner, BannerGroup, Campaign } from '../../../../../../shared/models';

import {
    CreativeService,
    SiteService
} from '../../../../../../shared/services';

@Component({
  selector: 'app-creatives-tab',
  templateUrl: './creatives-tab.component.html',
  styleUrls: ['./creatives-tab.component.css']
})
export class CreativesTabComponent implements OnInit {

    @Input() campaign: Campaign;

    isLoading: boolean = false;
    bannerGroups: BannerGroup[];
    selectedCreatives: Banner[];

    constructor(
        private creativeService: CreativeService,
        private siteService: SiteService,
    ) { }

    ngOnInit() {
        this.creativeService.listBanners( this.siteService.getCurrentSiteId(), this.campaign.id ).subscribe(
            ( bannerGroups: BannerGroup[] ) => {
                this.bannerGroups = bannerGroups;
                this.selectedCreatives = this.bannerGroups.map(
                    bannerGroup => 
                        bannerGroup.creatives.find(c => c.imageUrl === bannerGroup.imageUrl )
                            || bannerGroup.creatives[0]
                );
                this.isLoading = false;
            }, error => {
                this.isLoading = false;
            } );
    }
}
