import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {
    AuthService,
    availableLanguages,
    countries,
    globalSignInCountries,
    countryCodes,
    EMPTY,
    indonesiaRegistrationUrl,
    Item,
    ItemGroup,
    JwtService,
    localStorageName,
    LocalStorageService,
    PopupConfiguration,
    ResponseStatusCodes,
    SignIn,
    Site,
    SiteService,
    siteStatus
} from '../shared';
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
    isInvalidEmailFormat: boolean = false;
    isRemembered: boolean = false;
    systemErrorTime: string = '';
    correlationId: string = '';
    langAvailable: {};
    countries = globalSignInCountries;
    selectedCountry: Item = new Item();
    
    isSignUpPopupVisible: boolean = false;
    signUpPopupConfiguration: PopupConfiguration = new PopupConfiguration();
    protected readonly env = env;
    protected readonly countryCodes = countryCodes;


    constructor( private authService: AuthService,
                 private jwtService: JwtService,
                 private router: Router, private siteService: SiteService,
                 private localStorageService: LocalStorageService ) {
        this.setCurrentCountry();
        if (env.countryCode === countryCodes.indonesia) {
            this.initializeSignUpPopup();
        }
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
        this.isInvalidEmailFormat = false;
        this.isLoading = true;

        if ( !this.account.name || !this.account.password ) {
            this.isLoading = false;
            return;
        }

        if ( !this.isValidEmail( this.account.name ) ) {
            this.isInvalidEmailFormat = true;
            this.isLoading = false;
            return;
        }

        if ( this.isRemembered ) {
            localStorage.setItem( localStorageName.accountName, this.account.name );
        } else {
            localStorage.removeItem( localStorageName.accountName );
        }
        this.correlationId = this.getCorrelationId();
        const countryCode = env.countryCode === countryCodes.indonesia ? this.selectedCountry.value.toString() : null;
        const isGlobal = env.countryCode === countryCodes.indonesia ? this.selectedCountry.checked : false;
        this.authService.signIn( this.account.name.trim(), this.account.password, this.correlationId, countryCode, isGlobal ).subscribe(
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

    isValidEmail( email: string ): boolean {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test( email.trim() );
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
        this.setCurrentCountry( selectedCountry.name);
    }

    setCurrentCountry(countryName?: string | number) {
        if (countryName) {
            this.localStorageService.setItem(localStorageName.selectedCountry, countryName);
            return;
        }
        const localStorageCountryName = this.localStorageService.getStringItem(localStorageName.selectedCountry);
        if (localStorageCountryName) {
            this.selectedCountry = this.countries.find(item => item.name === localStorageCountryName);
        } else {
            this.selectedCountry = new ItemGroup(countries[env.countryCode], env.countryCode, null, false);
        }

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
        } else {
            this.router.navigate(['/sign-up']);
        }
    }

    onSignUpPopupConfirmed(isConfirmed: boolean) {
        this.isSignUpPopupVisible = false;
        if (isConfirmed) {
            window.open(indonesiaRegistrationUrl, '_blank');
        }
    }
}
