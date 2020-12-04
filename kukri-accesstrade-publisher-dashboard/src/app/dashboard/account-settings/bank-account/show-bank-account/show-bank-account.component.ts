import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BankAccount } from '../../../../shared/models';
import { BankAccountService } from '../../../../shared/services';
import { otherBank } from '../../../../shared/constants';
import { env } from '../../../../../environments/environment';

@Component( {
    templateUrl: 'show-bank-account.component.html'
})

export class ShowBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();
    isLoading: boolean = false;
    isFailed: boolean = false;
    isOtherBank: boolean = false;
    currency: string = "";
    env = env;

    constructor( private route: ActivatedRoute,
            private bankAccountService: BankAccountService ) { }

    ngOnInit() {
        this.isLoading = true;

        this.bankAccountService.getBankAccount().subscribe(
            (bankAccount: BankAccount) => {
                this.setData(bankAccount);
                this.isLoading = false; 
            },
            error => { this.isFailed = true; this.isLoading = false; }
        );
    }

    setData(bankAccount) {
        this.bankAccount = bankAccount;
        const currency = this.bankAccount.currency;
        if (currency) {
            this.currency = `${currency.code} - ${currency.name}`;
        }
        this.isOtherBank = this.bankAccount.bankId == otherBank.value;
    }
}