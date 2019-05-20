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
import { BaseTrackingComponent } from './base-tracking.component';

@Component( {
    templateUrl: 'sign-up.component.html'
} )

export class SignUpComponent extends BaseTrackingComponent {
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
    countries: Country[] = [];

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private router: Router,
                 private route: ActivatedRoute,
                 private stringService: StringService,
                 private authService: AuthService,
                 countryService: CountryService,
                 private localizationService: LocalizationService ) {
        super( countryService );
        this.setCurrentLanguageName();
        this.langAvailable = availableLanguages;
    }

    ngOnInit() {
        const activeCountries =
            () => this.getActiveCountries();

        const countryCodeByParameter =
            ( countries ) => this.getCountryCodeByParameter( countries );

        const publisherRegistrationCampaignDetails =
            ( countryCode ) => this.getPublisherRegistrationCampaignDetails( countryCode );

        const trackPublisherRegistrationCampaign =
            ( tackingDetails ) => new Promise( resolve => {
                this.trackPublisherRegistrationCampaign( tackingDetails );
                resolve();
            });

        [activeCountries, countryCodeByParameter, publisherRegistrationCampaignDetails,
                 trackPublisherRegistrationCampaign].reduce((promiseChain, currentTask) => {
            return promiseChain.then(chainResults => {
                const inputData = chainResults && chainResults[chainResults.length -1];
                return currentTask(inputData).then(currentResult => [ ...chainResults, currentResult ])
            });
        }, Promise.resolve([])).then(finalResult => {
            this.countries = finalResult[0];
            this.selectedCountryCode = finalResult[1] ? finalResult[1] : this.countryCodeByLocale;
        });
    }

    getActiveCountries() {
        return new Promise(resolve => {
            if ( this.isCountrySelectionEnabled ) {
                this.isLoading = true;
                this.countryService.getActiveCountries().subscribe(
                    ( countries: Country[] ) => {
                        this.isLoading = false;
                        resolve( countries );
                    },
                    error => {
                        this.isFailed = true;
                        this.isLoading = false;
                    }
                );
            }
        });
    }

    getCountryCodeByParameter( countries: Country[] ) {
        return new Promise( resolve => {
            this.route.queryParams.subscribe( param => {
                if ( param[ 'country' ] ) {
                    let countryCodeParameter = param[ 'country' ].toUpperCase();
                    resolve( countries.filter( country => country.code == countryCodeParameter )
                        .map( country => country.code )[ 0 ] );
                } else {
                    resolve();
                }
            });
        });
    }

    trackPublisherRegistrationCampaign( tackingDetails: PublisherRegistrationCampaignDetails ) {
        console.log(tackingDetails);
        if ( tackingDetails
            && tackingDetails.isPublisherRegistrationCampaignEnabled
            && tackingDetails.trackerDomain ) {
            console.log("okay");
            const timestamp = new Date().getTime();
            const s = document.createElement('script');
            s.src = `http://click.${tackingDetails.trackerDomain}/js/nct/lp.js?cb=${timestamp}`;
            s.async = true;
            var e = document.getElementsByTagName('script')[0];
            e.parentNode.insertBefore(s, e);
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
}