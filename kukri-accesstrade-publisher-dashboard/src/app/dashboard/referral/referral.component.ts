import { Component } from '@angular/core';
import { SiteService } from '../../shared/services';
import { Site } from '../../shared/models';
import { siteStatus } from "../../shared/constants";
import { InvitationUrlComponent } from './invitation-url/invitation-url.component'

@Component( {
    templateUrl: 'referral.component.html'
} )

export class ReferralComponent {
    isShowSites: boolean = true;
    sites: Site[] = [];
    currentSite: Site;

    constructor( private siteService: SiteService ) {
    }

    ngOnInit() {
        let currentSiteId: number = this.siteService.getCurrentSiteId();
        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                for ( let i: number = 0; i < sites.length; i++ ) {
                    if ( siteStatus.approved != sites[i].status ) {
                        continue;
                    }

                    if ( currentSiteId == sites[i].id ) {
                        this.currentSite = sites[i];
                    }

                    this.sites.push(sites[i]);
                }
            }
        );
    }

    selectSite(currentSiteId: number) {
        for ( let i: number = 0; i < this.sites.length; i++ ) {
            if ( currentSiteId == this.sites[i].id ) {
                this.currentSite = this.sites[i];
                this.siteService.setCurrentSiteId(currentSiteId);

                break;
            }
        }
        location.reload();
    }

    checkShowSites( componentRef ) {
        this.isShowSites = componentRef instanceof InvitationUrlComponent;
    }
}