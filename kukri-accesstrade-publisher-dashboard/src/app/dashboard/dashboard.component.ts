import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { siteStatus } from "../shared/constants";
import { Site } from "../shared/models";
import { AuthService, SiteService } from '../shared/services';
import { TranslateService } from 'ng2-translate';
import {LanguageSwitchService} from "../shared/services/switch-lang/language-switch.service";

@Component( {
    selector: 'body',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent {

    isLoading: boolean;
    isFailed: boolean;
    isNavExpanded: boolean = true;
    hasApprovedSite: boolean = false;
    currentLanguageName: string;
    langAvailable:{};
    constructor( private siteService: SiteService, private authService: AuthService,
            private router:Router, private translate: TranslateService, private changeLang: LanguageSwitchService) {
        this.isNavExpanded = true;
        this.langAvailable = this.changeLang.availableLanguagesPublic;
    }

    ngOnInit() {
        this.setCurrentLanguageName();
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
        location.reload();
    }

    setCurrentLanguageName(){
        this.currentLanguageName = this.changeLang.getCurrentLanguageName();
    }

    setLanguage(toLang : string):void{
        this.changeLang.setLanguage(toLang);
        this.setCurrentLanguageName();
    }
}
