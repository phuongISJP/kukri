import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {
    AccountChecking,
    AccountTabPath,
    BankAccount,
    BankAccountService,
    DEFAULT_IMAGE,
    ImageFileModel,
    otherBank
} from '../../../../shared';
import {env} from '../../../../../environments/environment';
import {OtpGuard} from '../../../../shared/guards/otp.guard';
import { AppState } from '../../../../store/app.state';
import { Store } from '@ngrx/store';
import { selectAccountSettingChecking } from '../../../../store/selectors/account.selectors';

@Component({
    templateUrl: 'show-bank-account.component.html',
    styleUrls: ['show-bank-account.component.scss']
})

export class ShowBankAccountComponent implements OnInit {
    bankAccount = new BankAccount;
    isLoading: boolean = false;
    isFailed: boolean = false;
    isOtherBank: boolean = false;
    currency: string = "";
    env = env;
    accountTabPath = AccountTabPath;
    bankPassbookImage = new ImageFileModel;
    defaultBankPassbookImage = DEFAULT_IMAGE;
    readonly ACCOUNT_NUMBER_LABEL = this.env.isBankPassbookEnabled ? 'Account Number' : 'Account number (or IBAN)';

    constructor(
        public router: Router,
        private bankAccountService: BankAccountService,
        private otpGuard: OtpGuard,
        private store: Store<AppState>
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
            error: () => {
                this.handleErrors();
            }
        });
        this.store.select( selectAccountSettingChecking ).subscribe( ( response: AccountChecking ) => {
            if (!response.isBankAccountValid) this.router.navigate([this.accountTabPath.bankAccountEdit]);
        } );
    }

    setData(bankAccount: BankAccount) {
        this.bankAccount = bankAccount;
        const currency = this.bankAccount.currency;
        if (currency) {
            this.currency = `${currency.code} - ${currency.name}`;
        }
        this.isOtherBank = this.bankAccount.bankId == otherBank.value;
    }

    edit() {
        this.router.navigate([this.accountTabPath.bankAccountEdit]);
    }
    handleErrors() {
        this.isFailed = true;
        this.isLoading = false;
        this.otpGuard.isValidOtp = false;
        this.otpGuard.canActivate();
        this.router.navigate([this.accountTabPath.otpVerification]);
    }

}
