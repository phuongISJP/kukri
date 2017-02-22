import { Component } from '@angular/core';
import { siteStatus } from "../../shared/constants";
import { Site } from "../../shared/models";
import { SiteService } from '../../shared/services';

@Component( {
    templateUrl: 'campaigns.component.html'
})

export class CampaignsComponent {
    sites: Site[] = [];
    currentSite: Site;
    isFailed: boolean;

    constructor( private siteService: SiteService ) { }

    ngOnInit() {
        this.isFailed = false;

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
            },
            error => { 
                this.isFailed = true;
            }
        );
    }
    
    selectSite(currentSiteId: number) {
        for ( let i: number = 0; i < this.sites.length; i++ ) {
            if ( currentSiteId == this.sites[i].id ) {
                this.currentSite = this.sites[i];
            }
        }
    }
}