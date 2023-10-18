import {Component} from '@angular/core';
import {
    AuthService,
    countries,
    globalDashboardCountries,
    countryCodes,
    EmailCountryCode,
    Item,
    ItemGroup,
    localStorageName,
    LocalStorageService,
    PublisherAccountService,
    ResponseStatusCodes
} from '../../shared';
import {env} from '../../../environments/environment';

@Component( {
    templateUrl: 'resend-activation-link.component.html'
} )

export class ResendActivationLinkComponent {
    email: string;
    isIncorrectEmail: boolean = false;
    isBadRequest: boolean = false;
    isShowingSuccessMessage: boolean = false;
    isLoading: boolean = false;
    selectedcountries = globalDashboardCountries;
    selectedCountry: Item = new Item();

    protected readonly env = env;
    protected readonly countryCodes = countryCodes;

    constructor(
        private authService: AuthService,
        private publisherAccountService: PublisherAccountService,
        private localStorageService: LocalStorageService,
    ) { }

    ngOnInit() {
        if ( this.authService.isSignedIn()) {
            this.isLoading = true;
            this.publisherAccountService.getEmail().subscribe(
                ( email: string ) => {
                    this.email = email;
                    this.isLoading = false;
                },
                ( error: Response ) => {
                    this.isLoading = false;
                }
            );
        }
        this.setCurrentCountry();
    }

    resendActivationLinkEmail() {
        this.isIncorrectEmail = false;
        this.isShowingSuccessMessage = false;
        this.isLoading = true;
        this.isBadRequest = false;
        const emailCountryCode = new EmailCountryCode(this.email, this.selectedCountry.value.toString());
        this.authService.resendActivationLinkBy( emailCountryCode ).subscribe(
            success => {
                this.isShowingSuccessMessage = true;
                this.isLoading = false;
            },
            ( error: Response ) => {
                if ( error.status === ResponseStatusCodes.notFound ) {
                    this.isIncorrectEmail = true;
                } else {
                    this.isBadRequest = true;
                }
                this.isLoading = false;
            }
        );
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
        let country = null;
        if (localStorageCountryName) {
            country = this.selectedcountries.find(item => item.name === localStorageCountryName);
        }
        if ( country ) {
            this.selectedCountry = new ItemGroup(country.name, country.value);
        } else {
            this.selectedCountry = new ItemGroup(countries[env.countryCode], env.countryCode);
        }

    }
}
