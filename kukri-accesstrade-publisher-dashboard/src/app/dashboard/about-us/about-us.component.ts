import { Component } from '@angular/core';
import { CompanyDetails } from '../../shared/models';
import { env } from '../../../environments/environment';
import { DomSanitizer } from '@angular/platform-browser';
import { CountryService } from "../../shared/services/account-settings/country.service";
import { AddressDetails } from "../../shared/models/about-us/address-details.model";

@Component( {
    templateUrl: 'about-us.component.html'
} )

export class AboutUsComponent {

    countryCompany: CompanyDetails = new CompanyDetails();
    isLoading: boolean = false;
    isFalse: boolean = false;
    firstAddressDetails: AddressDetails;
    secondAddressDetails: AddressDetails;

    constructor( private sanitizer: DomSanitizer, private countryService: CountryService ) {
    }

    ngOnInit() {
        this.isLoading = true;

        this.countryService.getCountryCompany().subscribe(
            ( countryCompany: CompanyDetails ) => {
                this.countryCompany = countryCompany;
                this.firstAddressDetails = this.countryCompany.offices[ 0 ];
                this.secondAddressDetails = this.countryCompany.offices[ 1 ] ? this.countryCompany.offices[ 1 ] : null;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
                this.isFalse = true;
            }
        )
    }
}
