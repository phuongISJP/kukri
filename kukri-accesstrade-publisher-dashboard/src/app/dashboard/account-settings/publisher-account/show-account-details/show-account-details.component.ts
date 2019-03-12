import { Component } from '@angular/core';

import { IndividualAccount, CorporateAccount } from '../../../../shared/models';
import { accountTypes, CertificateApprovalStatus } from '../../../../shared/constants';
import { PublisherAccountService, CountryService } from '../../../../shared/services';
import { env } from '../../../../../environments/environment';

@Component({
    templateUrl : "show-account-details.component.html"
})

export class ShowAccountDetailsComponent {
    individual = new IndividualAccount();
    corporate = new CorporateAccount();
    isLoading: boolean = true;
    isFailed: boolean = false;
    accountType: string;
    isIndividual: boolean;
    isLegacyPublisherIdentificationDataDisplayed : boolean = false;
    env = env;
    certificateApprovalStatus = CertificateApprovalStatus;
    
    constructor( private publisherAccountService: PublisherAccountService, private countryService: CountryService ) {}

    ngOnInit() {
        this.isLoading = true;
        this.publisherAccountService.getAccount().subscribe(
            account => {
                this.isFailed = false;
                this.accountType = account.accountType; 
                console.log(this.accountType);
                if (accountTypes.INDIVIDUAL == accountTypes[this.accountType]
                    || accountTypes.OVERSEAS_INDIVIDUAL == accountTypes[this.accountType]) {
                    this.individual = account;
                    this.isIndividual = true;
                } else {
                    this.corporate = account;
                    this.isIndividual = false;
                    this.countryService.getDisplayLegacyPublisherIdentificationData().subscribe(
                        ( isLegacyPublisherIdentificationDataDisplayed: boolean ) => {
                            console.log('display');
                            this.isLegacyPublisherIdentificationDataDisplayed = isLegacyPublisherIdentificationDataDisplayed;
                            console.log(this.isLegacyPublisherIdentificationDataDisplayed);
                            }
                    );
                }
                this.isLoading = false;
            },
            error => {
                console.log('error');
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}