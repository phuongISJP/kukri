import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
    CampaignService,
    CreativeService,
    LocalStorageService,
    SiteService
} from '../../../../../shared/services';
import { campaignTabDescription, campaignTabName } from '../../../../../shared/constants';
import { BaseCampaignsListingComponent } from "../base-campaigns-listing.component";

@Component( {
    selector: 'app-available-campaigns',
    templateUrl: './../campaigns-listing-tab.component.html',
    styleUrls: ['./../campaigns-listing.component.css']
} )
export class AvailableCampaignsComponent extends BaseCampaignsListingComponent {
    // navIsFixed: boolean = false;
    // position: number = 0;
    // lastScrollTop = 0;
    constructor( protected campaignService: CampaignService,
                 protected siteService: SiteService,
                 protected route: ActivatedRoute,
                 protected router: Router,
                 protected creativeService : CreativeService,
                 protected localStorageService: LocalStorageService ) {
        super( campaignService, siteService, route, router,creativeService,localStorageService );
    }

    // @ViewChild("tabMessage", { static: false }) tabMessage: ElementRef;

    // ngAfterViewInit() {
    //     this.position = this.tabMessage.nativeElement.getBoundingClientRect().top;
    // }

    loadCampaigns() {
        this.isLoading = true;
        this.hasMultipleCampaignGroup = false;
        this.selectedTabName = campaignTabName.available;
        this.campaignTabDescription = campaignTabDescription.available;

        this.campaignService.listUnaffiliatedCampaigns( this.siteId, this.keyword, this.selectedCampaignCategories, this.selectedCampaignTypes, this.selectedCountries )
            .subscribe( campaigns => {
                this.campaigns = campaigns.content;

                this.isFailed = false;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            } );
    }

    // @HostListener("window:scroll", [])
    // onWindowScroll() {
    //     if ((document.body.scrollTop > this.position && document.body.scrollTop < this.lastScrollTop)) {
    //         this.navIsFixed = true;
    //         document.getElementsByClassName('panel-campaign-tab')[0].classList.add('scroll-tabs-to-top');
    //     } else {
    //         this.navIsFixed = false;
    //         document.getElementsByClassName('panel-campaign-tab')[0].classList.remove('scroll-tabs-to-top');
    //     }
    //     this.lastScrollTop = document.body.scrollTop;
    // }
}
