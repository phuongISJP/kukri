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
    isLegacyPublisherIdentificationDataEnabled : boolean = false;
    env = env;
    certificateApprovalStatus = CertificateApprovalStatus;
    
    constructor( private publisherAccountService: PublisherAccountService, private countryService: CountryService ) {}

    ngOnInit() {
        this.isLoading = true;
        this.publisherAccountService.getAccount().subscribe(
            account => {
                this.isFailed = false;
                this.accountType = account.accountType;
                if (accountTypes.INDIVIDUAL === accountTypes[this.accountType]
                    || accountTypes.OVERSEAS_INDIVIDUAL === accountTypes[this.accountType]
                    || accountTypes.INFLUENCER === accountTypes[this.accountType]) {
                    this.individual = account;
                    this.isIndividual = true;
                } else {
                    this.corporate = account;
                    this.isIndividual = false;
                    this.countryService.isLegacyPublisherIdentificationDataEnabled().subscribe(
                        ( isLegacyPublisherIdentificationDataEnabled: boolean ) => {
                            this.isLegacyPublisherIdentificationDataEnabled = isLegacyPublisherIdentificationDataEnabled;
                        }
                    );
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