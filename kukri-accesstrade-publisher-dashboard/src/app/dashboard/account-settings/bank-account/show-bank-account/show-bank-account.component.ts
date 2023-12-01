import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {AccountTabPath, BankAccount, BankAccountService, otherBank} from '../../../../shared';
import {env} from '../../../../../environments/environment';
import {OtpGuard} from '../../../../shared/guards/otp.guard';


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
        private bankAccountService: BankAccountService,
        private otpGuard: OtpGuard
    ) {
    }

    ngOnInit() {
        this.getBankAccountInfo();
    }

    getBankAccountInfo() {
        this.isLoading = true;
        this.bankAccountService.getBankAccount().subscribe({
            next: (bankAccount) => {
                this.bankAccountService.setBankAccount(bankAccount);
                this.setData(bankAccount);
                this.isLoading = false;
            },
            error: (error) => {
                this.handleErrors();
            }
        });
        this.bankAccountService.bankAccountIsRequired$.subscribe(isRequired => {
            if (isRequired) this.router.navigate([this.accountTabPath.bankAccountEdit]);
        });
    }

    setData(bankAccount: BankAccount) {
        this.bankAccount = bankAccount;
        const currency = this.bankAccount.currency;
        if (currency) {
            this.currency = `${currency.code} - ${currency.name}`;
        }
        this.isOtherBank = this.bankAccount.bankId == otherBank.value;
    }
    handleErrors() {
        this.isFailed = true;
        this.isLoading = false;
        this.otpGuard.isValidOtp = false;
        this.otpGuard.canActivate();
        this.router.navigate([this.accountTabPath.otpVerification]);
    }
}
