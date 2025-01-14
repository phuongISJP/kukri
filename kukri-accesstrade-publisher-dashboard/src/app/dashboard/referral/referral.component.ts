import { Component, OnInit } from '@angular/core';
import { PagesService, Site, SiteService, siteStatus } from '../../shared';
import { InvitationUrlComponent } from './invitation-url';

@Component( {
    templateUrl: 'referral.component.html'
} )

export class ReferralComponent implements OnInit{
    isShowSites: boolean = true;
    sites: Site[] = [];
    currentSite: Site;

    constructor( private siteService: SiteService, private pagesService: PagesService) {
        this.pagesService.pageTitle.next( 'Referral' );
    }

    ngOnInit() {
        const currentSiteId: number = this.siteService.getCurrentSiteId();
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

    checkShowSites( componentRef ) {
        this.isShowSites = componentRef instanceof InvitationUrlComponent;
    }
}