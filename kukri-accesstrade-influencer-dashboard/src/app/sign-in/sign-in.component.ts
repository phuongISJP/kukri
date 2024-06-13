import { MatDialog } from '@angular/material/dialog';
import { agencyIdParam } from './../../../../kukri-accesstrade-publisher-dashboard/src/app/shared/constants/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BaseComponent } from '../shared/components/base.component';
import {
    aes256IV,
    aes256Key,
    countryCodes,
    defaultLanguageByCountryCode,
    localStorageName,
    socialNetworkType,
    termOfUseDomain,
    utmCampaign,
    utmContent,
    utmMedium,
    utmSource,
    utmTerm
} from '../shared/constants';
import { Country, InfluencerUser } from '../shared/models';
import {
    AuthService as AccessTradeAuthService,
    CountryService,
    CryptoService,
    JwtService,
    LocalizationService,
    LocalStorageService
} from '../shared/services';
import { CountrySelectorComponent } from './country-selector/country-selector.component';
import * as uuid from 'uuid';
import { ResponseStatusCodes } from '../shared/constants/response';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';

declare const $: any;

@Component( {
    selector: 'app-login',
    templateUrl: './sign-in.component.html',
    styleUrls: [
        './sign-in.component.css',
        '../../../node_modules/bootstrap-social/bootstrap-social.css',
        '../../../node_modules/bootstrap-social/assets/css/font-awesome.css'
    ],
} )

export class SignInComponent extends BaseComponent implements OnInit, OnDestroy {
    isLoggedIn: boolean = false;
    countryCode: string = countryCodes.malaysia;
    photoUrl = 'assets/images/welcome.png';
    countries: Country[] = [];
    selectedCountry: Country = new Country( '', '' );
    shouldShowCountrySelection = false;
    isNotInfluencer: boolean = false;
    isDeniedInfluencer: boolean = false;
    constructor( private accessTradeAuthService: AccessTradeAuthService,
        private jwtService: JwtService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private cryptoService: CryptoService,
        private countryService: CountryService,
        private dialog: MatDialog,
        private localizationService: LocalizationService,
        private localStorageService: LocalStorageService) {
        super();
        GoogleAuth.initialize();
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

    async googleSignIn() {
        try {
            let googleUser = await GoogleAuth.signIn();
            this.signIn( googleUser );
        } catch (e) {
            // do nothing.
        }
    }

    ngDoCheck() {
        $( "#credential_picker_container" ).hide();
    }

    ngOnDestroy() {
        this.dialog.closeAll();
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

    signIn( user ) {
        this.isNotInfluencer = false;
        this.isDeniedInfluencer = false;
        const correlationId = this.getCorrelationId();
        this.isLoggedIn = ( user != null );
        if ( this.isLoggedIn ) {
            this.showLoader();
            this.accessTradeAuthService.authenticateOauth( this.createUser( user ), correlationId ).subscribe(
                success => {
                    this.photoUrl = user.imageUrl;
                    this.jwtService.loadAuthInfo();
                    this.saveSingleSignOn();
                    this.completeSignInAction();
                    this.hideLoader();
                },
                ( error: Response ) => {
                    if ( error.status == ResponseStatusCodes.notAcceptable ) {
                        this.isNotInfluencer = true;
                    } else if ( error.status == ResponseStatusCodes.notFound ) {
                        this.isDeniedInfluencer = true;
                    }
                    this.hideLoader();
                    this.isLoggedIn = false;
                }
            );
        }
    }

    saveCountryCode( selectedCountryCode: string ) {
        localStorage.setItem( localStorageName.countryCode, selectedCountryCode );
        this.jwtService.setTimestampApiPath( selectedCountryCode );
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
        this.isLoggedIn = false;
        this.accessTradeAuthService.signOut();
    }

    createUser( user ): InfluencerUser {
        const influencerUser: InfluencerUser = new InfluencerUser();
        influencerUser.countryCode = localStorage.getItem(localStorageName.countryCode).toUpperCase();
        influencerUser.socialNetworkType = socialNetworkType.google;
        influencerUser.socialNetworkId = user.id;
        influencerUser.socialNetworkAuthToken = user.authentication.accessToken;
        influencerUser.firstName = user.givenName;
        influencerUser.lastName = user.familyName;
        influencerUser.middleName = this.getMiddleNameFromName( user.name, user.familyName, user.givenName );
        influencerUser.email = user.email;
        influencerUser.profilePictureUrl = user.imageUrl;
        influencerUser.referralId = this.getReferralId();
        influencerUser.agencyId = this.getParameter(agencyIdParam);
        const utmParameters = this.getUtmParameters();
        influencerUser.utmSource = utmParameters.get(utmSource) || null;
        influencerUser.utmMedium = utmParameters.get(utmMedium) || null;
        influencerUser.utmContent = utmParameters.get(utmContent) || null;
        influencerUser.utmCampaign = utmParameters.get(utmCampaign) || null;
        influencerUser.utmTerm = utmParameters.get(utmTerm) || null;
        return influencerUser;
    }

    getMiddleNameFromName( name, familyName, givenName ): string {
        return name.substring(givenName.length, name.length - familyName.length).trim();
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
