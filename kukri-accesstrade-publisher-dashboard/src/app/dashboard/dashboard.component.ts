import { Component } from '@angular/core';

import { localStorageName, siteStatus } from "../shared/constants";
import { Site } from "../shared/models";
import { AuthService, ErrorLogService, SiteService } from '../shared/services';
import { CustomNavigationExpansion } from '../shared/assets/scripts/customized/custom-navigation-expansion';
import { TutorialContainingPageBaseComponent } from "./tutorial-containing-page-base/tutorial-containing-page-base.component";

@Component( {
    selector: 'body',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends TutorialContainingPageBaseComponent {

    isLoading: boolean;
    isFailed: boolean;
    hasApprovedSite: boolean = false;
    isNavigationExpanded: boolean = false;
    isShowApplyCampaignTooltip: boolean = true;

    constructor(
        private siteService: SiteService,
        private authService: AuthService,
        private errorLogService: ErrorLogService) {
        super();
    }

    ngOnInit() {
        this.initTutorial();
        this.initiateCustomNavigationExpansion();
        localStorage[localStorageName.canShowNoActiveSitePopup] = Number( true );
        this.errorLogService.commitAvailableErrorLog();
        if ( this.siteService.getCurrentSiteId() ) {
            this.hasApprovedSite = true;
            this.isLoading = false;
        } else {
            this.setCurrentSite();
        }
    }

    setCurrentSite() {
        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                if ( sites != null ) {
                    for ( let i: number = 0; i < sites.length; i++ ) {
                        if ( sites[i].status == siteStatus.approved ) {
                            this.siteService.setCurrentSiteId( sites[i].id );
                            this.hasApprovedSite = true;
                            this.isLoading = false;
                            return;
                        }
                    }
                }
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    signOut() {
        this.authService.signOut();
        location.reload();
    }

    toggle( event ) {
        if ( !event.target.hasAttribute( 'data-toggle' ) &&
            !event.target.parentNode.hasAttribute( 'data-toggle' ) ) {
            this.isNavigationExpanded = !this.isNavigationExpanded;
        }
    }

    initiateCustomNavigationExpansion() {
        new CustomNavigationExpansion();
    }

    initTutorial() {
        if ( this.isShowApplyCampaignTooltip ) {
            this.startApplyCampaignTutorial();
        }
    }
}
