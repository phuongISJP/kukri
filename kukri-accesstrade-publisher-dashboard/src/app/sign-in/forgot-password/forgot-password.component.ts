import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
    AuthService,
    countries,
    countryCodes,
    EmailCountryCode,
    globalDashboardCountries,
    Item,
    ItemGroup,
    localStorageName,
    LocalStorageService
} from '../../shared';
import { env } from '../../../environments/environment';
import { NoticeType } from "../../shared/models/at-notice/at-nottice.model";

@Component({
    templateUrl: 'forgot-password.component.html'
})

export class ForgotPasswordComponent {
    email: string;
    isIncorrectEmail: boolean = false;
    isShowingGuideMessage: boolean = true;
    isLoading: boolean = true;
    countries = globalDashboardCountries;
    selectedCountry: Item = new Item();
    emailCountryCode: EmailCountryCode;

    constructor(
        private authService: AuthService,
        private router: Router,
        private localStorageService: LocalStorageService,
    ) { }

    ngOnInit() {
        this.isLoading = false;
        this.setCurrentCountry();
    }

    sendEmail() {
        this.isIncorrectEmail = false;
        this.isLoading = true;
        this.emailCountryCode = new EmailCountryCode(this.email, this.selectedCountry.value.toString());
        this.authService.sendRecoveryCodeBy(this.emailCountryCode).subscribe(
            success => {
                this.router.navigate(['/sign-in/reset-password']);
            },
            error => {
                this.isIncorrectEmail = true;
                this.isLoading = false;
            }
        );
    }

    onCountryChanged(selectedCountry: Item) {
        this.selectedCountry = selectedCountry;
        this.setCurrentCountry(selectedCountry.name);
    }

    setCurrentCountry(countryName?: string | number) {
        if (countryName) {
            this.localStorageService.setItem(localStorageName.selectedCountry, countryName);
            return;
        }
        const localStorageCountryName = this.localStorageService.getStringItem(localStorageName.selectedCountry);
        let country = null;
        if (localStorageCountryName) {
            country = this.countries.find(item => item.name === localStorageCountryName);
        }
        if (country) {
            this.selectedCountry = new ItemGroup(country.name, country.value);
        } else {
            this.selectedCountry = new ItemGroup(countries[env.countryCode], env.countryCode);
        }

    }

    protected readonly env = env;
    protected readonly countryCodes = countryCodes;
    protected readonly NoticeType = NoticeType;
}
