import {Component} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {BankAccount} from '../../../../shared/models';
import {BankAccountService} from '../../../../shared/services';
import {AccountTabName, AccountTabPath, otherBank} from '../../../../shared/constants';
import {env} from '../../../../../environments/environment';
import {forkJoin} from "rxjs/observable/forkJoin";
import bankAccount = AccountTabName.bankAccount;

@Component({
    templateUrl: 'show-bank-account.component.html'
})

export class ShowBankAccountComponent {
    bankAccount: BankAccount = new BankAccount();
    isLoading: boolean = false;
    isFailed: boolean = false;
    isOtherBank: boolean = false;
    currency: string = "";
    env = env;
    accountTabPath = AccountTabPath

    constructor(
        public router: Router,
        private bankAccountService: BankAccountService
    ) {
    }

    ngOnInit() {
        this.getBankAccountInfo();
    }

    getBankAccountInfo() {
        this.isLoading = true;
        this.bankAccountService.currenBankAccount.subscribe(
            bankAccount => {
                this.setData(bankAccount)
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
        this.bankAccountService.bankAccountIsRequest$.subscribe(
            isRequest => {
                if(isRequest) this.router.navigate([this.accountTabPath.bankAccountEditPath]);
            }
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