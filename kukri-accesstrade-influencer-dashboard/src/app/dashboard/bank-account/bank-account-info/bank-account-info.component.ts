import { Component } from '@angular/core';
import { BankAccount, Account } from '../../../shared/models';
import { BankAccountService, PublisherAccountService } from '../../../shared/services';
import { BaseComponent } from '../../../shared/components'
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component( {
    templateUrl: 'bank-account-info.component.html',
    styleUrls: ['./bank-account-info.component.css', '../bank-account.component.css'],
    providers: [ BankAccountService, PublisherAccountService ]
})

export class BankAccountInfoComponent extends BaseComponent {
    bankAccount: BankAccount;
    isUserBadge: boolean = true;
    account: Account;
    accountType: string;
    isIndividual: boolean;
    isBankAccountFullFilled: boolean = false;
    constructor( private bankAccountService: BankAccountService,
                 private publisherAccountService: PublisherAccountService) { 
        super();
    }

    ngOnInit() {
        this.showLoader();
        forkJoin( [this.publisherAccountService.getAccount(),
                    this.bankAccountService.getBankAccount()]
        ).subscribe( data => {
            this.account = data[0];
            this.bankAccount = data[1];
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