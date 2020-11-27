import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BankAccount } from '../../../../shared/models';
import { BankAccountService, LocalizationService } from '../../../../shared/services';
import { othersBank } from '../../../../shared/constants';
import { env } from '../../../../../environments/environment';

@Component( {
    templateUrl: 'show-bank-account.component.html'
})

export class ShowBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();
    isLoading: boolean = false;
    isFailed: boolean = false;
    isOthersBank: boolean = false;
    currency: string = "";
    env = env;

    constructor( private route: ActivatedRoute,
            private bankAccountService: BankAccountService,
            private localizationService: LocalizationService ) { }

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
        if (currency != undefined) {
            this.currency = `${currency.code} - ${currency.name}`;
        }
        this.isOthersBank = this.bankAccount.bankId == othersBank.value;
        if (this.bankAccount.bankName == othersBank.name) {
            this.bankAccount.bankName = this.localizationService.localize( othersBank.name );
        }
    }
}