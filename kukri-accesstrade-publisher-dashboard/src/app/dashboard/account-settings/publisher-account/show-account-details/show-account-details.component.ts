import {Component} from '@angular/core';

import {
    AccountTabPath,
    accountTypes,
    CertificateApprovalStatus,
    CorporateAccount,
    CountryService,
    IndividualAccount,
    PublisherAccountService,
} from '../../../../shared';
import {env} from '../../../../../environments/environment';

@Component({
    templateUrl : "show-account-details.component.html",
    styleUrls   : ["show-account-details.component.scss"]
})

export class ShowAccountDetailsComponent {
    individual = new IndividualAccount();
    corporate = new CorporateAccount();
    isLoading: boolean = true;
    isFailed: boolean = false;
    accountType: string;
    isIndividual: boolean = true;
    isLegacyPublisherIdentificationDataEnabled : boolean = false;
    env = env;
    certificateApprovalStatus = CertificateApprovalStatus;
    defaultImage : string = "../../assets/images/default-img.svg";
    pdfImage : string = "../../assets/images/pdf.svg";
    accountTabPath = AccountTabPath;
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
    isPdfFile( link: string ) {
        return link && link.toLowerCase().endsWith( ".pdf" );
    }
}
