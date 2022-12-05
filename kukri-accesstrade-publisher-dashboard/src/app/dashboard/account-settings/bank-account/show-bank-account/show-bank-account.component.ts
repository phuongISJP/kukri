import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {AccountTabPath, BankAccount, BankAccountService, otherBank} from '../../../../shared';
import {env} from '../../../../../environments/environment';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {BehaviorSubject} from 'rxjs';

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
    accountTabPath = AccountTabPath;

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
        const bankAccount$ = new BehaviorSubject(this.bankAccountService.bankAccount$)
        const isRequired$ = new BehaviorSubject(this.bankAccountService.bankAccountIsRequired$)
        forkJoin([bankAccount$, isRequired$]).subscribe(([bankAccount, isRequired]) => {
                this.setData(bankAccount);
                this.isLoading = false;
                if (isRequired) this.router.navigate([this.accountTabPath.bankAccountEdit]);
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            })
        bankAccount$.complete();
        isRequired$.complete();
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