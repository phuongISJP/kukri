import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {
    AccountChecking,
    AccountTabPath,
    BankAccount,
    BankAccountService,
    localStorageName,
    otherBank
} from '../../../../shared';
import {env} from '../../../../../environments/environment';
import {OtpGuard} from '../../../../shared/guards/otp.guard';
import {AppState} from '../../../../store/app.state';
import {Store} from '@ngrx/store';
import {selectAccountSettingChecking} from '../../../../store/selectors/account.selectors';
import {UpdateBankAccountComponent} from "../update-bank-account/update-bank-account.component";
import {MatDialog} from "@angular/material/dialog";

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
    percent = 0;
    availablePayment = 0;
    countryCode: string;
    minimumInternalPayment: number;
    minimumInternationalPayment: number;
    isMobile: boolean = false;
    protected readonly window = window;
    readonly ACCOUNT_NUMBER_LABEL = this.env.isBankPassbookEnabled ? 'Account Number' : 'Account number (or IBAN)';

    constructor(
        public router: Router,
        private bankAccountService: BankAccountService,
        private otpGuard: OtpGuard,
        private store: Store<AppState>,
        private dialog: MatDialog
    ) {
    }

    ngOnInit() {
        this.getBankAccountInfo();
        this.isMobile = this.window.innerWidth < 768;
        this.bankAccountService.bankAccount$.subscribe(bankAccount => {
            this.bankAccount = bankAccount;
        });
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
            const otpToken = localStorage.getItem(localStorageName.otpToken);
            if (!response.isBankAccountValid && otpToken && otpToken.length)
                this.openPopupEditBankAccount();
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

    openPopupEditBankAccount() {
        const mobileConfig = {
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
            panelClass: 'mobile-dialog-container'
        };
        const dialogRef = this.dialog.open(UpdateBankAccountComponent, this.isMobile ? mobileConfig : {
            width: '40%',
            height: '90%'
        });
        dialogRef.afterClosed().subscribe(result => {
            this.bankAccountService.reloadBankAccountAfterUpdate();
        });
    }

    handleErrors() {
        this.isFailed = true;
        this.isLoading = false;
        this.otpGuard.isValidOtp = false;
        this.otpGuard.canActivate();
        this.router.navigate([this.accountTabPath.otpVerification]);
    }

}
