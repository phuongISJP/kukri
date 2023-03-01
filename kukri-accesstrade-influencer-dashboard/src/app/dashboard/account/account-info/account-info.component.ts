import { Component } from '@angular/core';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { env } from 'src/environments/environment';
import { BaseComponent } from '../../../shared/components';
import { localStorageName } from '../../../shared/constants';
import { BankAccount, Account, Site } from '../../../shared/models';
import {
    BankAccountService,
    CountryService,
    LocalStorageService,
    PublisherAccountService,
    CryptoService
} from '../../../shared/services';
import { ReferralService } from "../../../shared/services/referral/referral.service";

@Component( {
    templateUrl: 'account-info.component.html',
    styleUrls: ['./account-info.component.css', '../../bank-account/bank-account.component.css']
})

export class AccountInfoComponent extends BaseComponent {
    
    private aes256SuperSignInKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SuperSignInIV: string = 'iv29V5ziYK3FlV1b';
    bankAccount: BankAccount;
    account: Account; 
    isBankAccountFullFilled: boolean = false;
    superPointPageLink: string = '';
    coursesLink: string = '';
    isSingleSignOn: boolean = false;
    isReferralAvailable: boolean = false;
    publisherDashboarUrl: string = this.getPublisherDashboardUrl();
    readonly noImagePath = 'assets/images/no-image-camera-icon.png';

    constructor( private bankAccountService: BankAccountService,
                 private publisherAccountService: PublisherAccountService,
                 private countryService: CountryService,
                 private localStorageService: LocalStorageService,
                 private referralService: ReferralService,
                 private cryptoService: CryptoService) {
        super();
    }

    ngOnInit() {
        this.showLoader();
        this.generateSuperLoginLinks();
        forkJoin( [
            this.publisherAccountService.getAccount(),
            this.bankAccountService.getBankAccount(),
            this.publisherAccountService.getSsoToken()
        ] ).subscribe(
            ( [account, bankAccount, ssoToken] ) => {
                this.account = account;
                this.bankAccount = bankAccount;
                this.isBankAccountFullFilled = this.isFullFilled( this.bankAccount );
                const decryptedToken = this.cryptoService.decryptAES256( decodeURIComponent(ssoToken), this.aes256SuperSignInKey, this.aes256SuperSignInIV );
                this.publisherDashboarUrl = this.publisherDashboarUrl + this.generateToken( decryptedToken );
                this.isSingleSignOn = this.localStorageService.getBooleanItem( localStorageName.isSingleSignOn );
                this.hideLoader();
            },
            error => {
                this.hideLoader();
            } );
        this.referralService.isReferralAvailable().subscribe(
            response => {
                this.isReferralAvailable = response;
            }
        );
    }

    isFullFilled( bankAccount: BankAccount ) {
        return !!( bankAccount.bankName && bankAccount.branchName && bankAccount.accountType
            && bankAccount.accountHolderName && bankAccount.accountNumber );
    }

    generateSuperLoginLinks() {
        forkJoin( [ this.publisherAccountService.generateSingleSignOnKey(),
                    this.countryService.getPublisherCountryCode() ] ).subscribe( data => {
            const aes256Secret = data[0];
            const publisherCountryCode = data[1].toLowerCase();
            this.coursesLink = `https://academy.accesstrade.global/autologin.php?secret=${aes256Secret}&redirect=courses`;
            this.superPointPageLink = this.getSuperPointPageLink() + `${aes256Secret}&country=${publisherCountryCode}`;
        } );
    }

    getSuperPointPageLink() {
        return env.superPointPageLink;
    }

    getPublisherDashboardUrl() {
        return env.publisherDashboardUrls[localStorage.getItem( localStorageName.countryCode )] + `#/sign-in/super-sign-in?token=`;
    }

    generateToken( decryptedToken: string ): string {
        const splitToken = decryptedToken.split(":")
        const email = splitToken[0];
        const authorization = splitToken[1].substring( 0, 64 );
        const isUserSingleSignIn = true;
        return encodeURIComponent( this.cryptoService.encryptAES256Base64(
            `${email}:${authorization}:${isUserSingleSignIn}`,
            this.aes256SuperSignInKey,
            this.aes256SuperSignInIV ) );
    }
}
