import {Component} from '@angular/core';

import {
    AccountTabPath,
    accountTypes,
    CertificateApprovalStatus,
    CorporateAccount,
    CountryService,
    IndividualAccount,
} from '../../../../shared';
import {env} from '../../../../../environments/environment';
import { AppState } from '../../../../store/app.state';
import { Store } from '@ngrx/store';
import { selectAccountDetails } from '../../../../store/selectors/account.selectors';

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
    constructor(
        private countryService: CountryService,
        private store: Store<AppState>
        ) {}

    ngOnInit() {
        this.isLoading = true;
        this.store.select( selectAccountDetails ).subscribe( ( account: any ) => {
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
