import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {affiliationStatus, Campaign, customCreativeTabName, ShowCreative} from '../../../../../shared';
import {CreativeService, SiteService} from 'src/app/shared';
import {ActivatedRoute, Router} from '@angular/router';

@Component( {
    selector: 'app-campaign-tabs',
    templateUrl: './campaign-tabs.component.html',
    styleUrls: ['./campaign-tabs.component.scss']
})
export class CampaignTabsComponent implements OnInit {
    @Input() selectedTab: number;
    @Input() campaign: Campaign;
    @Output() showCreativeDetails = new EventEmitter();

    selectedTabName = '';
    customCreativeTabName = '';
    isAffiliatedCampaign: boolean;
    isCustomCreativeAvailable: boolean;
    isQuickLinkAvailable: boolean;
    isSeoContentAvailable: boolean;
    isProductFeedAvailable: boolean;
    isImageCreativeGroupAvailable: boolean;
    isTextLinksAvailable: boolean;
    affiliationStatuses: any = affiliationStatus;
    isLoading: boolean = false;

    constructor(private creativeService: CreativeService,
                private siteService: SiteService,
                private router: Router,
                private route: ActivatedRoute
    ) {

    }

    ngOnInit() {
        this.isLoading = true;
            this.creativeService.listCreativeAvailabilities( this.siteService.getCurrentSiteId(), this.campaign.id )
                .subscribe(( campaign: Campaign ) => {
                    this.isCustomCreativeAvailable = campaign.customCreativesAvailable;
                    this.isSeoContentAvailable = campaign.seoContentAvailable;
                    this.isProductFeedAvailable = campaign.productFeedAvailable;
                    this.isImageCreativeGroupAvailable = campaign.imageCreativeGroupAvailable;
                    this.isTextLinksAvailable = campaign.textLinksAvailable;
                    this.isQuickLinkAvailable = campaign.quickLinkAvailable;
                    this.setCustomCreativeTabName();
                    this.isAffiliatedCampaign = this.campaign.affiliationStatus === this.affiliationStatuses.approved;
                    this.setSelectedTabIndex();
                    this.isLoading = false;
                }, error => {
                    this.isLoading = false;
                });
    }

    setSelectedTabIndex() {
        this.route.queryParams.subscribe(params => {
            this.selectedTab = params['tabIndex'] || 0;
        });
    }

    setCustomCreativeTabName() {
        if ( this.isCustomCreativeAvailable ) {
            this.customCreativeTabName = customCreativeTabName.customCreative
        }
        else {
            this.customCreativeTabName = customCreativeTabName.editCreative;
        }
    }

    showDetails( creative: ShowCreative ) {
        this.showCreativeDetails.emit( creative );
    }

    tabChanged(event: number) {
        this.router.navigate(['./'], {relativeTo: this.route, queryParams: {tabIndex: event}});
        this.removeMatTabHeaderAttribute();
    }
    private removeMatTabHeaderAttribute() {
        const matTabList = document.getElementsByClassName('mat-tab-list')[0];
        if ( matTabList ) {
            matTabList.removeAttribute('style');
        }
    }
}
