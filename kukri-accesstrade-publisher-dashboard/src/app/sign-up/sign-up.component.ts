import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { termsOfServiceUrl, availableLanguages, agencyIdParam } from '../shared/constants';
import { SignUpIndividual, SignUpCorporation, Country } from '../shared/models';
import { AuthService, StringService } from '../shared/services';
import { CountryService } from '../shared/services/account-settings';
import { env } from '../../environments/environment';
import { LocalizationService } from "../shared/services/common/localization.service";

@Component( {
    templateUrl: 'sign-up.component.html'
})

export class SignUpComponent {
    corporateName: string = '';
    lastName: string = '';
    firstName: string = '';
    siteName: string = '';
    siteUrl: string = '';
    email: string = '';
    password: string = '';
    passwordConfirmation: string = '';
    isAgreed: boolean = true;
    currentLanguageName: string;
    selectedCountryCode: string;
    langAvailable: {};
    isCountrySelectionEnabled = env.isCountrySelectionEnabled;
    countries: Country[] = [];

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private stringService: StringService,
        private authService: AuthService,
        private countryService: CountryService,
        private localizationService: LocalizationService
    ) {
        this.setCurrentLanguageName();
        this.langAvailable = availableLanguages;
    }

    ngOnInit() {
        if ( this.isCountrySelectionEnabled ) {
            this.isLoading = true;
            this.countryService.getActiveCountries().subscribe(
                ( countries: Country[] ) => {
                    this.countries = countries;
                    this.isLoading = false;
                    this.setDefaultCountryCodeByParameter();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        }
    }

    signUpCorporation() {
        this.isLoading = true;
        this.isFailed = false;

        let account: SignUpCorporation = new SignUpCorporation();
        account.corporateName = this.corporateName;
        account.lastName = this.lastName;
        account.firstName = this.firstName;
        account.siteName = this.siteName;
        account.siteUrl = this.siteUrl;
        account.email = this.email;
        account.password = this.stringService.hashMd5( this.password );
        account.agencyId = this.getAgencyId();
        account.countryCode = this.selectedCountryCode;

        this.authService.signUpCorporation( account ).subscribe(
            ( isSignedUp: boolean ) => {
                this.router.navigate( ['/sign-up/activate-account'] );
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    signUpIndividual() {
        this.isLoading = true;
        this.isFailed = false;

        let account: SignUpIndividual = new SignUpIndividual();
        account.siteName = this.siteName;
        account.siteUrl = this.siteUrl;
        account.email = this.email;
        account.password = this.stringService.hashMd5( this.password );
        account.agencyId = this.getAgencyId();
        account.countryCode = this.selectedCountryCode;

        this.authService.signUpIndividual( account ).subscribe(
            ( isSignedUp: boolean ) => {
                this.router.navigate( ['/sign-up/activate-account'] );
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    setCurrentLanguageName() {
        this.currentLanguageName = this.localizationService.getCurrentLanguageName();
    }

    setLanguage( toLang: string ): void {
        this.localizationService.setLanguage( toLang );
        this.setCurrentLanguageName();
    }

    getAgencyId(): string {
        return this.route.snapshot.queryParams[agencyIdParam];
    }

    get publisherTermsOfServiceUrl(): string {
        return `${termsOfServiceUrl}ACCESSTRADE_${this.selectedCountryCode}_TOS_FOR_PUBLISHER.pdf`;
    }

    setDefaultCountryCodeByParameter() {
        this.route.queryParams.subscribe( param => {
            let countryCodeExit: boolean;
            if ( param['country'] ) {
                let paramCountryCode = param['country'].toUpperCase();
                for ( let country of this.countries ) {
                    if ( country.code === paramCountryCode ) {
                        this.selectedCountryCode = paramCountryCode;
                        countryCodeExit = true;
                    }
                }
                if ( countryCodeExit !== true ) {
                    this.selectedCountryCode = env.findCountryCodeByLocale();
                }
            } else {
                this.selectedCountryCode = env.findCountryCodeByLocale();
            }
        });
    }
}