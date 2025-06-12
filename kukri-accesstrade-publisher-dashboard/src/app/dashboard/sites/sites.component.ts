import { Component } from '@angular/core';
import { siteStatus, isSiteChange } from "../../shared/constants";
import { Site } from "../../shared/models";
import { SiteService, LocalStorageService } from '../../shared/services';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';

@Component( {
    templateUrl: 'sites.component.html'
})

export class SitesComponent {
    sites: Site[] = [];
    currentSite: Site;
    isLoading: boolean = false;
    isFailed: boolean;

    constructor( private siteService: SiteService, private translate: TranslateService, private localStorageService: LocalStorageService, private router: Router ) { }

    ngOnInit() {
        this.isLoading = true;
        this.isFailed = false;

        let currentSiteId: number = this.siteService.getCurrentSiteId();

        this.siteService.currentSites.subscribe({
            next: ( sites: Site[] ) => {
                this.sites = [];

                if ( sites && sites.length > 0 ) {
                    for ( let i: number = 0; i < sites.length; i++ ) {
                        if ( siteStatus.approved !== sites[i].status ) {
                            continue;
                        }

                        if ( currentSiteId === sites[i].id ) {
                            this.currentSite = sites[i];
                        }

                        this.sites.push(sites[i]);
                    }

                    if ( !this.currentSite && this.sites.length > 0 ) {
                        this.currentSite = this.sites[0];
                        this.siteService.setCurrentSiteId(this.currentSite.id);
                    }
                } else {
                    this.currentSite = null;
                }

                this.isLoading = false;
            },
            error: ( error ) => {
                this.isFailed = true;
                this.isLoading = false;
            }
        });

        setTimeout(() => {
            if ( !this.sites || this.sites.length === 0 ) {
                this.loadSitesDirectly();
            }
        }, 1000);
    }

    loadSitesDirectly() {
        this.siteService.listSites().subscribe({
            next: ( sites: Site[] ) => {
                if ( sites && sites.length > 0 ) {
                    this.siteService.setSites( sites );
                }
            },
            error: ( error ) => {
                this.isFailed = true;
                this.isLoading = false;
            }
        });
    }
    
    selectSite(currentSiteId: number) {
        for ( let i: number = 0; i < this.sites.length; i++ ) {
            if ( currentSiteId == this.sites[i].id ) {
                this.currentSite = this.sites[i];
                this.siteService.setCurrentSiteId(currentSiteId);
                
                break;
            }
        }
        if ( this.router.url.includes( '/dashboard/sites/campaigns' ) ) {
            this.localStorageService.setItem( isSiteChange, true );
        }
        this.isLoading = true;
        location.reload();
    }
}