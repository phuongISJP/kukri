import {Component, Renderer2} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {
    aes256IV,
    aes256Key,
    agencyIdParam,
    AuthService,
    CampaignService,
    countryCodes,
    CountryDetail,
    CountryService,
    CryptoService,
    defaultLanguageByCountryCode,
    facebookDomains,
    facebookUrl,
    globalSignInCountries,
    indonesiaRegistrationUrl,
    Item,
    JwtService,
    LocalizationService,
    localStorageName,
    LocalStorageService,
    PopupConfiguration,
    publisherRegistrationCampaign,
    reCaptchaScriptId,
    SCHEME_HTTP,
    SCHEME_HTTPS,
    SignUpCorporation,
    SignUpIndividual,
    SiteService,
    StringService,
    termsOfServicePath,
    TrackingDetails,
    utmCampaign,
    utmContent,
    utmMedium,
    utmSource,
    utmTerm
} from '../shared';
import {env} from '../../environments/environment';
import { from, Observable } from 'rxjs';
import * as uuid from 'uuid';
import { ValidationErrors } from "@angular/forms";

@Component( {
    templateUrl: 'sign-up.component.html'
} )

export class SignUpComponent {
    corporateName: string = '';
    siteName: string = '';
    siteUrl: string = '';
    email: string = '';
    password: string = '';
    isAgreed: boolean = true;
    selectedCountryCode: string;
    isCountrySelectionEnabled = env.isCountrySelectionEnabled;
    countryCodeByLocale: string = env.findCountryCodeByLocale();
    countries: CountryDetail[] = [];
    isCountryParameterCorrect: boolean = false;
    siteUrlScheme: string = SCHEME_HTTPS;
    isLoading: boolean = false;
    isFailed: boolean = false;
    fullSiteUrl: string = '';
    httpUrlScheme: string = SCHEME_HTTP;
    httpsUrlScheme: string = SCHEME_HTTPS;
    isFullSiteUrlValid: boolean = false;
    showPassword: boolean;
    isShowAllCountries: boolean = true;
    utmSource: string = '';
    selectedSite: string = '1';
    facebookUserName: string = '';
    firstName: string = '';
    lastName: string = ''
    isDisplay: boolean = true;
    facebookUrl: string = facebookUrl;
    isFailedAccessUrl: boolean = false;
    facebookDomains: string[] = facebookDomains;
    invalidEmailForPlusCharacter: boolean = false;
    
    signUpPopupConfiguration: PopupConfiguration = new PopupConfiguration();
    isSignUpPopupVisible: boolean = false;
    protected readonly env = env;
    protected readonly countryCodes = countryCodes;

    constructor( private router: Router,
                 private route: ActivatedRoute,
                 private stringService: StringService,
                 private authService: AuthService,
                 private countryService: CountryService,
                 private campaignService: CampaignService,
                 private localStorageService: LocalStorageService,
                 private localizationService: LocalizationService,
                 private jwtService: JwtService,
                 private renderer2: Renderer2,
                 private cryptoService: CryptoService,
                 private siteService:SiteService) {
    }

    ngOnInit() {
        this.setReferralUrl();
        this.setLanguageByCountryCode();
        this.initializeSignUpPopup();
        this.isLoading = true;
        this.countryService.getActiveCountries().subscribe(
            ( countries: CountryDetail[] ) => {
                this.countries = countries;
                this.isLoading = false;
                this.setCountryCodeByParameter();
                if (env.countryCode === countryCodes.indonesia) {
                    this.showSignUpPopup();
                }
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
        this.setDefaultCountryCode();
        if ( !this.isCountrySelectionEnabled ) {
            this.trackPublisherRegistrationCampaignLandingPage();
        }
        this.insertGoogleReCaptchaScript();
    }

    signUpCorporation() {
        this.isLoading = true;
        if ( this.isUrlAccessibleValidationEnabled() ) {
            this.siteService.isAccessibleUrl( this.getFullSiteUrl() ).subscribe(
                ( isAccessible: boolean ) => {
                    if ( isAccessible ) {
                        this.sendCreateSignupCorporationAccountRequest();
                    } else {
                        this.fetch( this.getFullSiteUrl() ).subscribe( response => {
                            this.sendCreateSignupCorporationAccountRequest();
                        }, error => {
                                this.isLoading = false;
                                this.isFailedAccessUrl = true;
                            }
                        );
                    }
                }
            );
        } else {
            this.sendCreateSignupCorporationAccountRequest();
        }
    }

    fetch( url: string ): Observable<any> {
        return from( fetch( url, { mode: 'no-cors' } ) );
    }

    signUpIndividual() {
        this.isLoading = true;
        if ( this.hasWebsiteOrBlog() && this.isUrlAccessibleValidationEnabled() ) {
            this.siteService.isAccessibleUrl( this.getFullSiteUrl() ).subscribe(
                ( isAccessible: boolean ) => {
                    if ( isAccessible ) {
                        this.sendCreateSignupIndividualAccountRequest();
                    } else {
                        this.fetch( this.getFullSiteUrl() ).subscribe( response => {
                            this.sendCreateSignupIndividualAccountRequest();
                        }, error => {
                                this.isLoading = false;
                                this.isFailedAccessUrl = true;
                            }
                        );
                    }
                }
            );
        } else {
            this.sendCreateSignupIndividualAccountRequest();
        }
    }

    sendCreateSignupCorporationAccountRequest() {
        this.isFailed = false;
        this.executeGrecaptcha().then( token => {
            let account: SignUpCorporation = new SignUpCorporation();
            account.corporateName = this.corporateName;
            account.email = this.email;
            account.password = this.stringService.hashMd5( this.password );
            account.agencyId = this.getAgencyId();
            account.countryCode = this.selectedCountryCode;
            account.token = token;
            account.referralId = this.getReferralId();
            account.siteUrl = this.fullSiteUrl;
            account.siteName = this.siteName;
            account.referralUrl = this.localStorageService.getStringItem( localStorageName.referralUrl );
            const utmParameters = this.getUtmParameters();
            account.utmSource = utmParameters.get(utmSource) || null;
            account.utmMedium = utmParameters.get(utmMedium) || null;
            account.utmContent = utmParameters.get(utmContent) || null;
            account.utmCampaign = utmParameters.get(utmCampaign) || null;
            account.utmTerm = utmParameters.get(utmTerm) || null;

            this.authService.signUpCorporation( account ).subscribe(
                ( isSignedUp: boolean ) => {
                    this.signIn( account.email, this.password );
                }, error => {
                    this.isFailed = true;
                    this.isLoading = false;
                } );
        } );
    }

    sendCreateSignupIndividualAccountRequest() {
        this.isFailed = false;
        this.executeGrecaptcha().then( token => {
            let account: SignUpIndividual = this.createSignUpIndividual( token );
            this.authService.signUpIndividual( account ).subscribe(
                ( isSignedUp: boolean ) => {
                    this.signIn( account.email, this.password );
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                }
                 );
        } );
    }

    getAgencyId(): string {
        return this.route.snapshot.queryParams[ agencyIdParam ];
    }

    get publisherTermsOfServiceUrl(): string {
        return `${termsOfServicePath}ACCESSTRADE_${this.selectedCountryCode}_TOS_FOR_PUBLISHER.pdf`;
    }

    setCountryCodeByParameter() {
        this.route.queryParams.subscribe( param => {
            if ( param[ 'country' ] ) {
                let countryCodeParameter = param[ 'country' ].toUpperCase();
                this.selectedCountryCode = this.countries
                    .filter( country => country.code == countryCodeParameter )
                    .map( country => country.code )[ 0 ];
                this.isCountryParameterCorrect = this.selectedCountryCode !== undefined;
                this.isShowAllCountries = !this.isCountryParameterCorrect;
            }
            this.setDefaultCountryCode();
            this.trackPublisherRegistrationCampaignLandingPage();
        } );
    }

    private setDefaultCountryCode() {
        if ( !this.selectedCountryCode ) {
            this.selectedCountryCode = this.countryCodeByLocale;
        }
    }

    trackPublisherRegistrationCampaignLandingPage() {
        this.campaignService.getEnabledLandingPageTrackingDetails( this.selectedCountryCode,
                publisherRegistrationCampaign ).subscribe(
            ( trackingDetails: TrackingDetails ) => {
                this.insertScript( trackingDetails.url );
            },
            error => {}
        );
    }

    insertScript( url: string ) {
        const s = document.createElement( 'script' );
        const scriptId = publisherRegistrationCampaign + '_lp';
        s.src = url;
        s.async = true;
        s.id = scriptId;
        const oldScript = document.getElementById( scriptId );
        if ( !oldScript ) {
            const e = document.getElementsByTagName( 'script' )[0];
            e.parentNode.insertBefore( s, e );
        }
    }

    setSiteUrlScheme( selectedProtocol: string ) {
        this.siteUrlScheme = selectedProtocol;
        this.fullSiteUrl = this.siteUrlScheme + this.siteUrl
    }

    updateSiteUrl() {
        this.isFailedAccessUrl = false;
        const indexOfProtocol = this.siteUrl.indexOf( '://' );
        if ( indexOfProtocol > 0 ) {
            const protocolUrl = this.siteUrl.substring( 0, indexOfProtocol );
            const domainAndPath = this.siteUrl.substring( indexOfProtocol );
            this.siteUrl = protocolUrl.toLowerCase().concat( domainAndPath );
            if ( this.siteUrl.startsWith( SCHEME_HTTP ) ) {
                this.siteUrl = this.siteUrl.replace( SCHEME_HTTP, '' );
                this.siteUrlScheme = SCHEME_HTTP;
            } else if ( this.siteUrl.startsWith( SCHEME_HTTPS ) ) {
                this.siteUrl = this.siteUrl.replace( SCHEME_HTTPS, '' );
                this.siteUrlScheme = SCHEME_HTTPS;
            }
        }
        this.fullSiteUrl = this.siteUrlScheme + this.siteUrl;
    }

    updateSiteName() {
        if ( !this.siteName && this.isFullSiteUrlValid ) {
            let url = new URL(this.fullSiteUrl);
            let hostNames = url.hostname
                    .replace( /.([^.]*)$/g, '' )
                    .replace( /w+[.]/g, '' )
                    .split( '.' );
            let pathNames = url.pathname.slice( 1 ).split( '/' );
            let siteNames = hostNames.concat(pathNames);
            this.siteName = siteNames.map(siteName =>
                    siteName.charAt( 0 ).toUpperCase() + siteName.slice( 1 ).toLowerCase())
                    .join(" ").trim();
        }
    }

    setValidFullSiteUrl(isFullSiteUrlValid: boolean) {
        this.isFullSiteUrlValid = isFullSiteUrlValid;
    }

    togglePassword() {
        this.showPassword = !this.showPassword;
    }

    getParameter( parameterName: string ): string {
        return this.route.snapshot.queryParams[parameterName];
    }

    setReferralUrl() {
        this.localStorageService.setItem( localStorageName.referralUrl, document.referrer );
    }

    setLanguageByCountryCode() {
        const countryCode: string = this.getParameter( 'country' );
        const defaultLanguageItem: Item = defaultLanguageByCountryCode.find( item => item.name === countryCode );
        if ( defaultLanguageItem ) {
            this.localStorageService.setItem( localStorageName.locale, defaultLanguageItem.value );
            this.localizationService.init();
        }
    }

    signIn( accountName: string, password: string ) {
        const correlationId = uuid.v4();
        this.authService.signIn( accountName, password, correlationId, this.selectedCountryCode ).subscribe(
            success => {
                this.jwtService.loadAuthInfo();
                this.saveSingleSignOn();
                const selectedCountry = globalSignInCountries.find(item => item.value === this.selectedCountryCode);
                if (env.countryCode === countryCodes.indonesia) this.localStorageService.setItem( localStorageName.selectedCountry, selectedCountry.name );
                this.router.navigate( ['/dashboard'] );
            }
        );
    }

    getCountries() {
        if ( this.isShowAllCountries ) {
            return this.countries;
        } else {
            return this.countries.filter( country => country.code == this.selectedCountryCode );
        }
    }

    showAllContries() {
        this.isShowAllCountries = true;
    }

    executeGrecaptcha() {
        return window['grecaptcha'].execute( env.siteKey, { action: 'signup' });
    }

    insertGoogleReCaptchaScript() {
        const scriptId = reCaptchaScriptId;
        const oldScript = document.getElementById( scriptId );
        if ( !oldScript ) {
            const s = this.renderer2.createElement('script');
            s.type = 'text/javascript';
            s.src = 'https://www.google.com/recaptcha/api.js?render=' + env.siteKey;
            s.id = scriptId;
            this.renderer2.appendChild(document.body, s);
        }
    }

    getUtmParameters(): Map<string, string> {
        let parameters = new Map();
        parameters.set(utmSource, this.route.snapshot.queryParams[ utmSource ]);
        parameters.set(utmMedium, this.route.snapshot.queryParams[ utmMedium ]);
        parameters.set(utmContent, this.route.snapshot.queryParams[ utmContent ]);
        parameters.set(utmCampaign, this.route.snapshot.queryParams[ utmCampaign ]);
        parameters.set(utmTerm, this.route.snapshot.queryParams[ utmTerm ]);
        return parameters;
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

    createSignUpIndividual( token: any ): SignUpIndividual {
        let account: SignUpIndividual = new SignUpIndividual();
        account.email = this.email;
        account.password = this.stringService.hashMd5( this.password );
        account.agencyId = this.getAgencyId();
        account.countryCode = this.selectedCountryCode;
        account.token = token;
        account.referralId = this.getReferralId();
        account.referralUrl = this.localStorageService.getStringItem( localStorageName.referralUrl );
        const utmParameters = this.getUtmParameters();
        account.utmSource = utmParameters.get(utmSource) || null;
        account.utmMedium = utmParameters.get(utmMedium) || null;
        account.utmContent = utmParameters.get(utmContent) || null;
        account.utmCampaign = utmParameters.get(utmCampaign) || null;
        account.utmTerm = utmParameters.get(utmTerm) || null;

        if ( !this.hasWebsiteOrBlog() ) {
            account.firstName = this.firstName;
            account.lastName = this.lastName;
            account.siteUrl = facebookUrl + this.facebookUserName;
            account.siteName = this.firstName + ' ' + this.lastName;
        } else {
            account.siteUrl = this.siteUrlScheme + this.siteUrl;
            account.siteName = this.siteName;
        }
        return account;
    }

    getFullSiteUrl() {
        if ( !this.hasWebsiteOrBlog() ) {
            return facebookUrl + this.facebookUserName;
        } else {
            return this.siteUrlScheme + this.siteUrl;
        }
    }

    onKeyUpFacebookProfile() {
        const lowerCaseFacebookUserName = this.facebookUserName.toLocaleLowerCase();
        this.facebookDomains.forEach(facebookDomain => {
            if (lowerCaseFacebookUserName.startsWith(facebookDomain)) {
                this.facebookUserName = this.facebookUserName
                                                .substring( facebookDomain.length,
                                                            this.facebookUserName.length );
                return;
            }
        });
    }

    isInvalidSignUpIndividual(
        siteNameError: boolean | ValidationErrors,
        siteUrlError: boolean | ValidationErrors,
        fullSiteUrlError: boolean | ValidationErrors,
        facebookUserNameError: boolean | ValidationErrors,
        firstNameError: boolean | ValidationErrors,
        lastNameError: boolean | ValidationErrors,
        emailError: boolean | ValidationErrors,
        passwordError: boolean | ValidationErrors ) {
        if ( emailError || passwordError || !this.isAgreed ) {
            return true;
        }
        if ( this.hasWebsiteOrBlog() ) {
            return siteNameError || siteUrlError || fullSiteUrlError || this.isFailedAccessUrl;
        } else {
            return facebookUserNameError || firstNameError || lastNameError;
        }
    }

    hasWebsiteOrBlog(): boolean {
       return this.selectedSite == '1';
    }

    keyupEmail() {
        this.invalidEmailForPlusCharacter = this.email.length > 0 && this.email.indexOf('+') > -1;
    }

    isUrlAccessibleValidationEnabled(): boolean {
        return this.countries.find( item => item.code === this.selectedCountryCode ).enabledForUrlAccessibleValidation;
    }

    saveSingleSignOn() {
        this.localStorageService.setBooleanItem( localStorageName.isSingleSignOn, false );
    }

    initializeSignUpPopup() {
        this.signUpPopupConfiguration.title = "Registration no longer available";
        this.signUpPopupConfiguration.message = "Registration restriction message";
        this.signUpPopupConfiguration.actionConfirmationButtonName = "Register for Indonesia";
        this.signUpPopupConfiguration.actionCancellationButtonName = "Close";
        this.signUpPopupConfiguration.isActionConfirmationButtonLeft = false;
    }

    showSignUpPopup() {
        if (env.countryCode === countryCodes.indonesia) {
            this.isSignUpPopupVisible = true;
        }
    }

    onSignUpPopupConfirmed(isConfirmed: boolean) {
        this.isSignUpPopupVisible = false;
        if (isConfirmed) {
            window.open(indonesiaRegistrationUrl, '_blank');
        } else {
            this.router.navigate(['/sign-in']);
        }
    }
}
