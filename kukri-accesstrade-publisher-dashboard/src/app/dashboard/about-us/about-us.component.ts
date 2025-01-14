import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { CompanyDetails, CountryService, PagesService } from '../../shared';
import { Address } from '../../shared/models/about-us/address-details.model';

@Component( {
    templateUrl: 'about-us.component.html',
    styleUrls: ['about-us.component.scss']
} )

export class AboutUsComponent implements OnInit {

    isLoading = false;
    isFailed = false;

    companyDetails: CompanyDetails = new CompanyDetails();
    firstAddress: Address;
    secondAddress: Address;
    protected readonly window = window;

    constructor(
        public sanitizer: DomSanitizer,
        private countryService: CountryService,
        private pagesService: PagesService) {
        this.pagesService.pageTitle.next('About Us');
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
        );
    }
}
