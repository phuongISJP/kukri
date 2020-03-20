import { Component } from '@angular/core';
import { BankAccount, Account, Site } from '../../../shared/models';
import { BankAccountService, PublisherAccountService, SiteService, LocalStorageService } from '../../../shared/services';
import { BaseComponent } from '../../../shared/components'
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component( {
    templateUrl: 'bank-account-info.component.html',
    styleUrls: ['./bank-account-info.component.css', '../bank-account.component.css'],
    providers: [BankAccountService, PublisherAccountService, SiteService, LocalStorageService]
})

export class BankAccountInfoComponent extends BaseComponent {
    bankAccount: BankAccount;
    account: Account;
    site: Site;
    isBankAccountFullFilled: boolean = false;
    constructor( private bankAccountService: BankAccountService,
                 private publisherAccountService: PublisherAccountService,
                 private siteService: SiteService,
                 private localStorageService: LocalStorageService) { 
        super();
    }

    ngOnInit() {
        this.showLoader();
        const siteId = this.localStorageService.getNumberItem( 'currentSiteId' );
        forkJoin( [
            this.publisherAccountService.getAccount(),
            this.bankAccountService.getBankAccount(),
            this.siteService.getSite( siteId )
        ] ).subscribe(
            ( [account, bankAccount, site] ) => {
                this.account = account;
                this.bankAccount = bankAccount;
                this.site = site;
                this.isBankAccountFullFilled = this.isFullFilled( this.bankAccount );
                this.hideLoader();
            },
            error => {
                this.hideLoader();
            });
    }

    isFullFilled( bankAccount: BankAccount ) {
        return !!( bankAccount.bankName && bankAccount.branchName && bankAccount.accountType
            && bankAccount.accountHolderName && bankAccount.accountNumber );
    }
}