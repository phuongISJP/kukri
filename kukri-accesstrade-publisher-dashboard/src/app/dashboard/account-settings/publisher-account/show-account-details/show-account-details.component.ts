import { Component } from '@angular/core';

import { IndividualAccount, CorporateAccount } from '../../../../shared/models';
import { accountTypes, CertificateApprovalStatusIconClass, countryCodes, CertificateApprovalStatus } from '../../../../shared/constants';
import { PublisherAccountService } from '../../../../shared/services';
import { env } from '../../../../../environments/environment';

@Component({
    templateUrl : "show-account-details.component.html"
})

export class ShowAccountDetailsComponent {
    individual = new IndividualAccount();
    corporate = new CorporateAccount();
    isLoading: boolean = true;
    isFailed: boolean = false;
    accountType:accountTypes;
    isIndividual: boolean;
    countryCode: string = env.countryCode;
    countryCodes = countryCodes;
    certificateApprovalStatus = CertificateApprovalStatus;
    
    constructor( private publisherAccountService: PublisherAccountService ) {}

    ngOnInit() {
        this.isLoading = true;
        this.publisherAccountService.getAccount().subscribe(
            account => {
                this.isFailed = false;
                this.accountType = account.accountType; 
                if (accountTypes.INDIVIDUAL.toFixed() == accountTypes[this.accountType]) {
                    this.individual = account;
                    this.isIndividual = true;
                } else {
                    this.corporate = account;
                    this.isIndividual = false;
                }
                
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}