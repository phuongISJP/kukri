import { Component } from '@angular/core';
import { Site } from "../shared/models";
import { SiteService } from '../shared/services';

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
    isNavExpanded: true;

    constructor( private siteService: SiteService ) {
        this.isNavExpanded = true;
    }

    ngOnInit() {
        if ( this.siteService.getCurrentSiteId() ) {
            return;
        }

        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                this.siteService.setCurrentSiteId( sites[0].id );
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}
