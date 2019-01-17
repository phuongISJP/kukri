import { Component } from '@angular/core';
import { CountryCompany } from '../../shared/models';
import { env } from '../../../environments/environment';
import { DomSanitizer } from '@angular/platform-browser';
import { CountryService } from "../../shared/services/account-settings/country.service";

@Component( {
    templateUrl: 'about-us.component.html'
} )

export class AboutUsComponent {

    countryCompany: CountryCompany = new CountryCompany;
    isLoading: boolean = false;
    isFalse: boolean = false;

    constructor( public sanitizer: DomSanitizer, private countryService: CountryService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.countryService.getCountryCompany().subscribe(
            ( countryCompany: CountryCompany ) => {
                this.countryCompany = countryCompany;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
                this.isFalse = true;
            }
        )
    }
}
