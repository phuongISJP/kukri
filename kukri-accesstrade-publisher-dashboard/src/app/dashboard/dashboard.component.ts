import { Component } from '@angular/core';
import { siteStatus } from "../shared/constants";
import { Site } from "../shared/models";
import { SiteService } from '../shared/services';

import { AuthService } from '../shared/services';
import { Router } from '@angular/router';

/**
*   This class represents the lazy loaded DashboardComponent.
*/

@Component( {
    selector: 'body',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent {

    isLoading: boolean;
    isFailed: boolean;
    isNavExpanded: boolean = true;
    hasApprovedSite: boolean = false;

    constructor( private siteService: SiteService, private authService: AuthService,
            private router:Router ) {
        this.isNavExpanded = true;
    }

    ngOnInit() {
        if ( this.siteService.getCurrentSiteId() ) {
            this.hasApprovedSite = true;
            this.isLoading = false;
            return;
        }

        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                if (sites != null) {
                    for ( let i: number = 0; i < sites.length; i++ ) {
                        if ( sites[i].status == siteStatus.approved ) {
                            this.siteService.setCurrentSiteId( sites[i].id );
                            this.hasApprovedSite = true;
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
        this.router.navigate( ['/sign-in'] );
    }
}
