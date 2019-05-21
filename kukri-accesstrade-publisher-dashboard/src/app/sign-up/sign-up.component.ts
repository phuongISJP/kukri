import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import {
    termsOfServiceUrl,
    availableLanguages,
    agencyIdParam
} from '../shared/constants';
import { SignUpIndividual, SignUpCorporation, Country, PublisherRegistrationCampaignDetails } from '../shared/models';
import { AuthService, StringService } from '../shared/services';
import { CountryService } from '../shared/services/account-settings';
import { env } from '../../environments/environment';
import { LocalizationService } from "../shared/services/common/localization.service";

@Component( {
    templateUrl: 'sign-up.component.html'
} )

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
    countryCodeByLocale: string = env.findCountryCodeByLocale();
    trackingProtocol: string = env.trackingProtocol;
    countries: Country[] = [];

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private router: Router,
                 private route: ActivatedRoute,
                 private stringService: StringService,
                 private authService: AuthService,
                 private countryService: CountryService,
                 private localizationService: LocalizationService ) {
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
                    this.setCountryCodeByParameter();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
            );
        }
        this.setDefaultCountryCode();
        if ( !this.isCountrySelectionEnabled ) {
            this.trackPublisherRegistrationCampaign();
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
            ( accountId: string ) => {
                this.router.navigate( [ '/sign-up/activate-account' ], { queryParams: { accountId: accountId } } );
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
            ( accountId: string ) => {
                this.router.navigate( [ '/sign-up/activate-account' ], { queryParams: { accountId: accountId } } );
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
        return this.route.snapshot.queryParams[ agencyIdParam ];
    }

    get publisherTermsOfServiceUrl(): string {
        return `${termsOfServiceUrl}ACCESSTRADE_${this.selectedCountryCode}_TOS_FOR_PUBLISHER.pdf`;
    }

    setCountryCodeByParameter() {
        this.route.queryParams.subscribe( param => {
            if ( param[ 'country' ] ) {
                let countryCodeParameter = param[ 'country' ].toUpperCase();
                this.selectedCountryCode = this.countries
                    .filter( country => country.code == countryCodeParameter )
                    .map( country => country.code )[ 0 ];
            }
            this.setDefaultCountryCode();
            this.trackPublisherRegistrationCampaign();
        } );
    }

    private setDefaultCountryCode() {
        if ( !this.selectedCountryCode ) {
            this.selectedCountryCode = this.countryCodeByLocale;
        }
    }

    trackPublisherRegistrationCampaign() {
        this.countryService.getPublisherRegistrationCampaignDetails( this.selectedCountryCode ).subscribe(
            ( trackingDetails: PublisherRegistrationCampaignDetails ) => {
                if ( trackingDetails && trackingDetails.isPublisherRegistrationCampaignEnabled
                    && trackingDetails.trackerDomain ) {
                    let url = this.createTrackingUrl( trackingDetails.trackerDomain );
                    this.insertScript( url );
                }
            },
            error => {}
        );
    }

    createTrackingUrl( trackerDomain: string ) {
        return `${this.trackingProtocol}://click.${trackerDomain}/js/nct/lp.js?cb=${this.getDateTime()}`;
    }

    getDateTime() {
        return new Date().getTime();
    }

    insertScript( url: string ) {
        const s = document.createElement( 'script' );
        s.src = url;
        s.async = true;
        var e = document.getElementsByTagName( 'script' )[0];
        e.parentNode.insertBefore( s, e );
    }
}