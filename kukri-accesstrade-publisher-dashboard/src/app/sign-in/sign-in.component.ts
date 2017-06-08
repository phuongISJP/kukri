import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from 'ng2-translate';

import { StringService, AuthService, JwtService } from '../shared/services';
import { localStorageName } from '../shared/constants';
import { SignIn } from '../shared/models';
import {LanguageSwitchService} from "../shared/services/switch-lang/language-switch.service";
import {Site} from "../shared/models/account-settings/site.model";
import {siteStatus} from "../shared/constants/account-settings";
import {SiteService} from "../shared/services/account-settings/site.service";

@Component( {
    templateUrl: 'sign-in.component.html'
})

export class SignInComponent {

    account: SignIn = new SignIn();
    isLoading: boolean = false;
    isAccountAuthFailed: boolean = false;
    isRemembered : boolean = false;
    currentLanguageName: string;
    langAvailable:{};
    constructor(
        private stringService: StringService,
        private authService: AuthService,
        private jwtService: JwtService,
        private router: Router,
        private translate: TranslateService,
        private changeLang: LanguageSwitchService,
        private siteService: SiteService
    ) {}

    ngOnInit() {
        this.langAvailable = this.changeLang.availableLanguagesPublic;
        this.setCurrentLanguageName();
        this.authService.signOut();
        
        let accountName: string = localStorage.getItem( localStorageName.accountName );
        if ( accountName != null) {
            this.account.name = accountName;
            this.isRemembered = true;
        }
    }

    signIn() {
        this.isAccountAuthFailed = false;
        this.isLoading = true;

        if ( !this.account.name || !this.account.password ) {
            this.isLoading = false;
            return;
        }
        
        if (this.isRemembered) {
            localStorage.setItem( localStorageName.accountName, this.account.name );
        } else {
            localStorage.removeItem( localStorageName.accountName );
        }

        this.authService.signIn( this.account.name, this.account.password ).subscribe(
            success => {
                this.jwtService.loadAuthInfo();
                this.siteService.listSites().subscribe(
                    ( sites: Site[] ) => {
                        if (sites != null) {
                            for ( let i: number = 0; i < sites.length; i++ ) {
                                if ( sites[i].status == siteStatus.approved ) {
                                    this.siteService.setCurrentSiteId( sites[i].id );
                                }
                            }
                        }
                        this.router.navigate( ['/dashboard'] );
                    }
                )
            },
            error => {
                this.isAccountAuthFailed = true;
                this.isLoading = false;
            }
        );
    }
    setCurrentLanguageName(){
        this.currentLanguageName = this.changeLang.getCurrentLanguageName();
    }
    setLanguage(toLang : string):void{
        this.changeLang.setLanguage(toLang);
        this.setCurrentLanguageName();
    }
}