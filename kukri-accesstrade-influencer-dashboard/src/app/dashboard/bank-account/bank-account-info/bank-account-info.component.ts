import { Component } from '@angular/core';
import { BankAccount, IndividualAccount } from '../../../shared/models';
import { BankAccountService, PublisherAccountService } from '../../../shared/services';
import { BaseComponent } from '../../../shared/components'

@Component( {
    templateUrl: 'bank-account-info.component.html',
    styleUrls: ['./bank-account-info.component.css', '../bank-account.component.css'],
    providers: [ BankAccountService, PublisherAccountService ]
})

export class BankAccountInfoComponent extends BaseComponent{
    bankAccount: BankAccount;
    isUserBadge: boolean = true;
    individual: IndividualAccount;
    accountType: string;
    isIndividual: boolean;
    constructor( private  bankAccountService: BankAccountService, private publisherAccountService: PublisherAccountService ) { 
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.publisherAccountService.getAccount().subscribe(
            account => {
                this.individual = account;
                this.bankAccountService.getBankAccount().subscribe( (res: BankAccount) => {
                   this.bankAccount = res; 
                   this.hideLoader();
                });
            },
            error => {
                this.hideLoader();
            }
        );
    }
}