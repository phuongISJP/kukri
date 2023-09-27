import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, JwtService, SiteService, LocalStorageService } from '../shared/services';
import {
    availableLanguages,
    EMPTY,
    localStorageName,
    siteStatus,
    ResponseStatusCodes,
    countryNames,
    countryCodes
} from '../shared/constants';
import {Item, ItemGroup, SignIn, Site} from '../shared/models';
import { Response } from "@angular/http";
import * as uuid from 'uuid';
import {env} from "../../environments/environment";

@Component( {
    templateUrl: 'sign-in.component.html'
})

export class SignInComponent {

    account: SignIn = new SignIn();
    isLoading: boolean = false;
    isAccountAuthFailed: boolean = false;
    isSystemError: boolean = false;
    isRemembered: boolean = false;
    systemErrorTime: string = '';
    correlationId: string = '';
    langAvailable: {};
    countries: ItemGroup[] = [
        new ItemGroup(countryNames.indonesia, countryCodes.indonesia),
        new ItemGroup(countryNames.singapore, countryCodes.singapore),
        new ItemGroup(countryNames.malaysia, countryCodes.malaysia),
    ];
    selectedCountry: Item = new Item();


    constructor( private authService: AuthService,
                 private jwtService: JwtService,
                 private router: Router, private siteService: SiteService,
                 private localStorageService: LocalStorageService ) {
        this.setCurrentCountry();
    }

    ngOnInit() {
        this.initCountryInfo();
        this.langAvailable = availableLanguages;
        this.authService.signOut();
        let accountName: string = localStorage.getItem( localStorageName.accountName );
        if ( accountName != null ) {
            this.account.name = accountName;
            this.isRemembered = true;
        }
    }
    initCountryInfo() {
        if(env.countryCode == countryCodes.indonesia) {
            this.setCurrentCountry();
        }
    }

    signIn() {
        this.isAccountAuthFailed = false;
        this.isSystemError = false;
        this.isLoading = true;

        if ( !this.account.name || !this.account.password ) {
            this.isLoading = false;
            return;
        }

        if ( this.isRemembered ) {
            localStorage.setItem( localStorageName.accountName, this.account.name );
        } else {
            localStorage.removeItem( localStorageName.accountName );
        }
        this.correlationId = this.getCorrelationId();
        const countryCode = env.countryCode == countryCodes.indonesia ? this.selectedCountry.value.toString() : null;
        this.authService.signIn( this.account.name, this.account.password, this.correlationId, countryCode ).subscribe(
            success => {
                this.isLoading = false;
                this.jwtService.loadAuthInfo();
                this.setCurrentSite();
                this.saveSingleSignOn();
            },
            ( error: Response ) => {
                if ( error.status == ResponseStatusCodes.unauthorized ) {
                    this.isAccountAuthFailed = true;
                } else {
                    this.isSystemError = true;
                    this.systemErrorTime = this.localStorageService.getStringItem( localStorageName.apiTimestampKey );
                }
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
                    this.redirect();
                } else {
                    this.router.navigate( ['/dashboard'] );
                }
            }
        );
    }

    redirect() {
        const initialUrl: string = this.authService.getInitialUrl;
        this.authService.setInitialUrl = EMPTY;
        this.router.navigate( [initialUrl ? initialUrl : '/dashboard'] );
    }

    getCorrelationId(): string {
        return uuid.v4();
    }

    saveSingleSignOn() {
        this.localStorageService.setBooleanItem( localStorageName.isSingleSignOn, false );
    }
    onCountryChanged( selectedCountry: Item ) {
        this.selectedCountry = selectedCountry;
        this.setCurrentCountry( selectedCountry.value);
    }

    setCurrentCountry(countryCode?: string | number) {
        if (countryCode) {
            this.localStorageService.setItem(localStorageName.selectedCountry, countryCode);
            return;
        }
        const localStorageCountryCode = this.localStorageService.getStringItem(localStorageName.selectedCountry);
        if (localStorageCountryCode) {
            const country = this.countries.find(item => item.value == localStorageCountryCode);
            this.selectedCountry = new ItemGroup(country.name, country.value);
        } else {
            this.selectedCountry = new ItemGroup(countryNames.malaysia, countryCodes.malaysia);
        }

    }

    protected readonly env = env;
    protected readonly countryCodes = countryCodes;
}