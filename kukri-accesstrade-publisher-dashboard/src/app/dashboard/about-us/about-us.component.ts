import {ChangeDetectorRef, Component} from '@angular/core';
import { CompanyDetails } from '../../shared/models';
import { DomSanitizer } from '@angular/platform-browser';
import { CountryService } from "../../shared/services/account-settings/country.service";
import { Address } from "../../shared/models/about-us/address-details.model";

@Component( {
    templateUrl: 'about-us.component.html'
} )

export class AboutUsComponent {

    isLoading: boolean = false;
    isFailed: boolean = false;

    companyDetails: CompanyDetails = new CompanyDetails();
    firstAddress: Address;
    secondAddress: Address;

    constructor(
        private sanitizer: DomSanitizer,
        private countryService: CountryService,
        private cdr: ChangeDetectorRef
    ) {
    }

    ngOnInit() {
        this.isLoading = true;

        this.countryService.getCompanyDetails().subscribe(
            ( companyDetails: CompanyDetails ) => {
                this.companyDetails = companyDetails;
                this.firstAddress = this.companyDetails.addresses[ 0 ];
                this.secondAddress = this.companyDetails.addresses[ 1 ] ? this.companyDetails.addresses[ 1 ] : null;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
                this.isFailed = true;
            }
        )
    }
}
