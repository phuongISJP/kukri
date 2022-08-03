import { Component, ViewEncapsulation } from '@angular/core';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { env } from 'src/environments/environment';
import { BaseComponent } from '../../../shared/components';
import { localStorageName } from '../../../shared/constants';
import { BankAccount, Account, Site } from '../../../shared/models';
import {
    BankAccountService,
    CountryService,
    LocalStorageService,
    PublisherAccountService
} from '../../../shared/services';
import { ReferralService } from "../../../shared/services/referral/referral.service";

@Component( {
    templateUrl: 'account-info.component.html',
    styleUrls: ['./account-info.component.css', '../../bank-account/bank-account.component.css']
})

export class AccountInfoComponent extends BaseComponent {
    bankAccount: BankAccount;
    account: Account; 
    isBankAccountFullFilled: boolean = false;
    superPointPageLink: string = '';
    coursesLink: string = '';
    inpageLink: string = '';
    isSingleSignOn: boolean = false;
    isReferralAvailable: boolean = false;

    constructor( private bankAccountService: BankAccountService,
                 private publisherAccountService: PublisherAccountService,
                 private countryService: CountryService,
                 private localStorageService: LocalStorageService,
                 private referralService: ReferralService) {
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.generateSuperLoginLinks();
        forkJoin( [
            this.publisherAccountService.getAccount(),
            this.bankAccountService.getBankAccount()
        ] ).subscribe(
            ( [account, bankAccount] ) => {
                this.account = account;
                this.bankAccount = bankAccount;
                this.isBankAccountFullFilled = this.isFullFilled( this.bankAccount );
                this.hideLoader();
                this.isSingleSignOn = this.localStorageService.getBooleanItem( localStorageName.isSingleSignOn );
            },
            error => {
                this.hideLoader();
            } );
        this.referralService.findReferralCampaignId().subscribe(
            referralCampaignId => {
                this.referralService.isEnabledInfluencerReferral( referralCampaignId ).subscribe(
                    response => {
                        console.log( response );
                        this.isReferralAvailable = response;
                    },
                    error => {
                        console.log( error )
                    }
                );
                console.log( referralCampaignId );

            },
            error => {
                console.log( error )
            }
        )
    }

    isFullFilled( bankAccount: BankAccount ) {
        return !!( bankAccount.bankName && bankAccount.branchName && bankAccount.accountType
            && bankAccount.accountHolderName && bankAccount.accountNumber );
    }

    generateSuperLoginLinks() {
        forkJoin( [ this.publisherAccountService.generateSingleSignOnKey(),
                    this.countryService.getPublisherCountryCode() ] ).subscribe( data => {
            const aes256Secret = data[0];
            const publisherCountryCode = data[1].toLowerCase();
            this.coursesLink = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=courses`;
            this.inpageLink = `https://inpage.es/autologin.php?secret=${aes256Secret}`;
            this.superPointPageLink = this.getSuperPointPageLink() + `${aes256Secret}&country=${publisherCountryCode}`;
        } );
    }

    getSuperPointPageLink() {
        return env.superPointPageLink;
    }
}
