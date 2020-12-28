import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService, JwtService } from '../shared/services';
import { availableLanguages, localStorageName } from '../shared/constants';
import { SignIn } from '../shared/models';
import { SiteService } from "../shared/services";
import { Site } from "../shared/models/account-settings/site.model";
import { siteStatus } from "../shared/constants/account-settings";

@Component( {
    templateUrl: 'sign-in.component.html'
})

export class SignInComponent {

    account: SignIn = new SignIn();
    isLoading: boolean = false;
    isAccountAuthFailed: boolean = false;
    isRemembered: boolean = false;
    langAvailable: {};

    constructor( private authService: AuthService,
                 private jwtService: JwtService,
                 private router: Router, private activatedRoute: ActivatedRoute, private siteService: SiteService ) {
    }

    ngOnInit() {
        this.langAvailable = availableLanguages;
        this.authService.signOut();
        let accountName: string = localStorage.getItem( localStorageName.accountName );
        if ( accountName != null ) {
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
                this.setCurrentSite();
            },
            error => {
                this.isAccountAuthFailed = true;
                this.isLoading = false;
            }
        );
    }

    setCurrentSite() {
        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                const approvedSite = sites.find( site => site.status == siteStatus.approved );
                if ( approvedSite ) {
                    this.siteService.setCurrentSiteId( approvedSite.id );
                    const redirectUrl = this.activatedRoute.snapshot.queryParams['redirectUrl'];
                    this.router.navigate( [redirectUrl ? redirectUrl : '/dashboard'] );
                }
            },
            error => {
                console.log( "Can not load site" )
            }
        );
    }
}