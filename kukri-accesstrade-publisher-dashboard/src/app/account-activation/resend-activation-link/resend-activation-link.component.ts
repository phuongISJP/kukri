import {Component} from '@angular/core';
import {
    AuthService,
    countryCodes,
    countryNames,
    Email,
    Item,
    ItemGroup,
    localStorageName,
    LocalStorageService,
    PublisherAccountService,
    ResponseStatusCodes
} from '../../shared';
import {Response} from "@angular/http";
import {env} from "../../../environments/environment";

@Component( {
    templateUrl: 'resend-activation-link.component.html'
} )

export class ResendActivationLinkComponent {
    email: Email = new Email();
    isIncorrectEmail: boolean = false;
    isBadRequest: boolean = false;
    isShowingSuccessMessage: boolean = false;
    isLoading: boolean = false;
    countries: ItemGroup[] = [
        new ItemGroup(countryNames.indonesia, countryCodes.indonesia),
        new ItemGroup(countryNames.singapore, countryCodes.singapore),
        new ItemGroup(countryNames.malaysia, countryCodes.malaysia),
    ];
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
                    this.email.email = email;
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
        this.authService.resendActivationLinkByEmail( this.email, this.selectedCountry.value ).subscribe(
            success => {
                this.isShowingSuccessMessage = true;
                this.isLoading = false;
            },
            ( error: Response ) => {
                if ( error.status == ResponseStatusCodes.notFound ) {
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
}
