import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {
    AuthService,
    countryCodes,
    countryNames,
    Email,
    Item,
    ItemGroup,
    localStorageName,
    LocalStorageService
} from '../../shared';
import {env} from 'src/environments/environment';

@Component({
    templateUrl: 'forgot-password.component.html'
})

export class ForgotPasswordComponent {
    email: Email = new Email();
    isIncorrectEmail:boolean;
    isShowingGuideMessage:boolean = true;
    isLoading: boolean = true;

    countries: ItemGroup[] = [
        new ItemGroup(countryNames.indonesia, countryCodes.indonesia),
        new ItemGroup(countryNames.singapore, countryCodes.singapore),
        new ItemGroup(countryNames.malaysia, countryCodes.malaysia),
    ];
    selectedCountry: Item = new Item();

    constructor(
        private authService:AuthService,
        private router:Router,
        private localStorageService: LocalStorageService,
        ) { }
    
    ngOnInit() {
        this.isLoading = false;
        this.setCurrentCountry();
    }

    sendEmail() {
        this.isIncorrectEmail = false;
        this.isLoading = true;
        this.authService.sendRecoveryCodeByEmail(this.email, this.selectedCountry.value).subscribe(
            success => {
                this.router.navigate( ['/sign-in/reset-password'] );
            },
            error => {
                this.isIncorrectEmail = true;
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

    protected readonly env = env;
    protected readonly countryCodes = countryCodes;
}
