import { MatDialog } from '@angular/material/dialog';
import { agencyIdParam } from './../../../../kukri-accesstrade-publisher-dashboard/src/app/shared/constants/common';
import { Component, OnInit } from '@angular/core';
import { AuthService, SocialUser, GoogleLoginProvider } from 'angularx-social-login';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseComponent } from '../shared/components/base.component';
import {
    countryCodes,
    termOfUseDomain,
    localStorageName,
    socialNetworkType,
    aes256IV,
    aes256Key,
    defaultLanguageByCountryCode,
    utmSource,
    utmMedium,
    utmContent,
    utmCampaign,
    utmTerm
} from '../shared/constants';
import { InfluencerUser, Country } from '../shared/models';
import { AuthService as AccessTradeAuthService, JwtService, CryptoService, CountryService, LocalizationService, LocalStorageService } from '../shared/services';
import { take } from 'rxjs/operators';
import { CountrySelectorComponent } from './country-selector/country-selector.component';
import * as uuid from 'uuid';
import { ResponseStatusCodes } from '../shared/constants/response';

@Component( {
    selector: 'app-login',
    templateUrl: './sign-in.component.html',
    styleUrls: [
        './sign-in.component.css',
        '../../../node_modules/bootstrap-social/bootstrap-social.css',
        '../../../node_modules/bootstrap-social/assets/css/font-awesome.css'
    ],
} )

export class SignInComponent extends BaseComponent implements OnInit {
    socialUser: SocialUser;
    isLoggedIn: boolean = false;
    countryCode: string = countryCodes.malaysia;
    photoUrl = 'assets/images/welcome.png';
    countries: Country[] = [];
    selectedCountry: Country = new Country( '', '' );
    shouldShowCountrySelection = false;
    isNotInfluencer: boolean = false;

    constructor( private authService: AuthService,
        private accessTradeAuthService: AccessTradeAuthService,
        private jwtService: JwtService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private cryptoService: CryptoService,
        private countryService: CountryService,
        private dialog: MatDialog,
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService) {
        super();
    }

    ngOnInit() {
        this.signOut();
        this.saveCountryCode( countryCodes.malaysia );
        this.countryService.getActiveCountriesForInfluencer().subscribe(
            ( countries: Country[] ) => {
                this.countries = countries;
                this.setCountryCodeByParameter();
                this.setShouldShowCountrySelection();
            }
        );
        if ( this.isInApp() ) {
            this.redirectWithQueryParams( '/user-redirection' );
        }
    }

    isInApp(): boolean {
        const userAgent = window.navigator.userAgent;
        const rules = [
            'WebView',
            '(iPhone|iPod|iPad)(?!.*Safari\/)',
            '(\\[FB)',
            '(Line|Instagram|TikTok|BytedanceWebview)',
            '(Version\\/4.0)'
        ];
        const regex = new RegExp(`(${rules.join('|')})`, 'ig');
        return Boolean(userAgent.match(regex));
    }

    saveCountryCode( selectedCountryCode: string ) {
        localStorage.setItem( localStorageName.countryCode, selectedCountryCode );
        this.jwtService.setTimestampApiPath( selectedCountryCode );
    }

    signIn() {
        this.isNotInfluencer = false;
        const correlationId = this.getCorrelationId();
        this.showLoader();
        this.authService.signIn( GoogleLoginProvider.PROVIDER_ID ).then(( socialUser: SocialUser ) => {
            this.socialUser = socialUser;
            this.isLoggedIn = ( this.socialUser != null );
            if ( this.isLoggedIn ) {
                this.accessTradeAuthService.authenticateOauth( this.createUser(), correlationId ).subscribe(
                    success => {
                        this.photoUrl = socialUser.photoUrl;
                        this.jwtService.loadAuthInfo();
                        this.saveSingleSignOn();
                        this.completeSignInAction ();
                    },
                    (error: Response) => {
                        if (error.status == ResponseStatusCodes.notAcceptable) {
                            this.isNotInfluencer = true;
                        }
                        this.hideLoader();
                        this.isLoggedIn = false;
                        this.socialUser = null;
                    }
                );
            } else {
                this.hideLoader();
            }
        } ).catch(
            error => {
                console.log( `[${correlationId}] Error occurs while logging in: ${error}` );
                this.hideLoader();
                this.redirectWithQueryParams('/user-redirection');
            }
        );
    }

    signInWithAccesstrade() {
        this.redirectWithQueryParams('/sign-in/accesstrade');
    }

    redirectWithQueryParams( targetPath: string ) {
        this.router.navigate( [targetPath], {
            relativeTo: this.activatedRoute,
            queryParams: this.activatedRoute.snapshot.queryParams,
            queryParamsHandling: 'merge',
        } );
    }

    getCorrelationId(): string {
        return uuid.v4();
    }

    signOut() {
        this.showLoader();
        this.isLoggedIn = false;
        this.socialUser = new SocialUser;
        this.authService.authState.pipe( take( 1 ) ).subscribe(( socialUser: SocialUser ) => {
            if ( socialUser != null ) {
                this.authService.signOut().then(() => this.hideLoader() );
            } else {
                this.hideLoader();
            }
        } );
        this.accessTradeAuthService.signOut();
    }

    createUser(): InfluencerUser {
        const influencerUser: InfluencerUser = new InfluencerUser();
        influencerUser.countryCode = this.selectedCountry.code.toUpperCase();
        influencerUser.socialNetworkType = socialNetworkType.google;
        influencerUser.socialNetworkId = this.socialUser.id;
        influencerUser.socialNetworkAuthToken = this.socialUser.authToken;
        influencerUser.firstName = this.socialUser.firstName;
        influencerUser.lastName = this.socialUser.lastName;
        influencerUser.middleName = this.getMiddleNameFromName();
        influencerUser.email = this.socialUser.email;
        influencerUser.profilePictureUrl = this.socialUser.photoUrl;
        influencerUser.referralId = this.getReferralId();
        influencerUser.agencyId = this.getParameter( agencyIdParam );
        const utmParameters = this.getUtmParameters();
        influencerUser.utmSource = utmParameters.get(utmSource) || null;
        influencerUser.utmMedium = utmParameters.get(utmMedium) || null;
        influencerUser.utmContent = utmParameters.get(utmContent) || null;
        influencerUser.utmCampaign = utmParameters.get(utmCampaign) || null;
        influencerUser.utmTerm = utmParameters.get(utmTerm) || null;
        return influencerUser;
    }

    get termsOfServiceUrl(): string {
        return `${termOfUseDomain}tos/ACCESSTRADE_${this.selectedCountry.code}_TOS_FOR_PUBLISHER.pdf`;
    }

    get privacyPolicyUrl(): string {
        return `${termOfUseDomain}pp/ACCESSTRADE_${this.selectedCountry.code}_PRIVACY_POLICY.pdf`;
    }

    getUtmParameters(): Map<string, string> {
        let parameters = new Map();
        parameters.set(utmSource, this.activatedRoute.snapshot.queryParams[ utmSource ]);
        parameters.set(utmMedium, this.activatedRoute.snapshot.queryParams[ utmMedium ]);
        parameters.set(utmContent, this.activatedRoute.snapshot.queryParams[ utmContent ]);
        parameters.set(utmCampaign, this.activatedRoute.snapshot.queryParams[ utmCampaign ]);
        parameters.set(utmTerm, this.activatedRoute.snapshot.queryParams[ utmTerm ]);
        return parameters;
    }

    completeSignInAction = () => {
        this.hideLoader();
        this.router.navigate( ['/dashboard'] );
    };

    getMiddleNameFromName(): string {
        return this.socialUser.name.substring( this.socialUser.firstName.length, this.socialUser.name.length - this.socialUser.lastName.length ).trim();
    }

    getReferralId(): number {
        try {
            const decryptedReferralId = this.cryptoService.decryptAES256(
                this.getParameter( 'referral_id' ), aes256Key, aes256IV )
                .match( /\d/g ).join( "" );
            const referralId: number = Number( decryptedReferralId );
            if ( !isNaN( referralId ) && referralId > 0 ) {
                return referralId;
            }
        } catch ( error ) {
            // do nothing.
        }
        return null;
    }

    getParameter( parameterName: string ): string {
        return this.activatedRoute.snapshot.queryParams[parameterName];
    }

    setCountryCodeByParameter() {
        this.activatedRoute.queryParams.subscribe( param => {
            if ( param.country ) {
                const countryCodeParameter = param.country.toUpperCase();
                this.selectedCountry.code = this.countries
                    .map( country => country.code )
                    .find( countryCode => countryCode === countryCodeParameter );

            }
            this.setSelectedCountryCode();
            this.setLanguageByCountryCode( this.selectedCountry.code.toLowerCase() );
            this.setCountryNameByCountryCode( this.selectedCountry.code );
        } );
    }

    openDialog() {
        this.dialog.open( CountrySelectorComponent, {
            width: '350px',
            hasBackdrop: true,
            disableClose: true,
            data: this.countries
        } ).afterClosed().subscribe( result => {
            if ( result && result.data ) {
                this.setCountryNameByCountryCode( result.data );
            }
        } );
    }

    private setCountryNameByCountryCode( selectedCountryCode: string ) {
        this.selectedCountry = this.countries.find( countryCode => countryCode.code === selectedCountryCode );
        this.setLanguageByCountryCode( this.selectedCountry.code.toLowerCase() );
        this.saveCountryCode( this.selectedCountry.code );
    }

    setSelectedCountryCode() {
        if ( !this.selectedCountry.code ) {
            if ( this.countries.length && !this.countries.find( country => country.code === countryCodes.malaysia ) ) {
                this.selectedCountry.code = this.countries[0].code;
            } else {
                this.selectedCountry.code = countryCodes.malaysia;
            }
            this.openDialog();
        }
    }

    private setShouldShowCountrySelection() {
        if ( this.countries.length > 1 ) {
            this.shouldShowCountrySelection = true;
        }
    }

    setLanguageByCountryCode( countryCode: string ) {
        this.localizationService.setLanguage( defaultLanguageByCountryCode.find( item => item.name === countryCode ).value );
    }

    saveSingleSignOn() {
        this.localStorageService.setBooleanItem( localStorageName.isSingleSignOn, false );
    }
}
