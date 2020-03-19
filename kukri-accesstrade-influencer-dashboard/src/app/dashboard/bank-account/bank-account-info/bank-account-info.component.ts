import { Component } from '@angular/core';
import { BankAccount, IndividualAccount, Site } from '../../../shared/models';
import { BankAccountService, PublisherAccountService, SiteService, LocalStorageService } from '../../../shared/services';
import { BaseComponent } from '../../../shared/components'
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component( {
    templateUrl: 'bank-account-info.component.html',
    styleUrls: ['./bank-account-info.component.css', '../bank-account.component.css'],
    providers: [ BankAccountService, PublisherAccountService,SiteService, LocalStorageService ]
})

export class BankAccountInfoComponent extends BaseComponent {
    bankAccount: BankAccount;
    isUserBadge: boolean = true;
    account: IndividualAccount;
    accountType: string;
    isIndividual: boolean;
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
        forkJoin( [this.publisherAccountService.getAccount(),
                    this.bankAccountService.getBankAccount(),
                    this.siteService.getSite(siteId)]
        ).subscribe( data => {
            this.account = data[0];
            this.bankAccount = data[1];
            this.site = data[2];
            this.isBankAccountFullFilled = !!( this.bankAccount.bankName
                                                && this.bankAccount.branchName
                                                && this.bankAccount.accountType
                                                && this.bankAccount.accountHolderName
                                                && this.bankAccount.accountNumber );
            this.hideLoader();
        },
        error => {
            this.hideLoader();
        });
    }
}