import {Component, OnInit} from '@angular/core';
import {forkJoin} from 'rxjs';
import {env} from 'src/environments/environment';
import {
    Account,
    BankAccount,
    BankAccountService,
    BaseComponent,
    CountryService,
    CryptoService,
    localStorageName,
    LocalStorageService,
    PublisherAccountService,
    ReferralService
} from '../../../shared';

@Component( {
    templateUrl: 'account-info.component.html',
    styleUrls: ['./account-info.component.css', '../../bank-account/bank-account.component.css']
})

export class AccountInfoComponent extends BaseComponent implements OnInit{
    
    private aes256SuperSignInKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SuperSignInIV: string = 'iv29V5ziYK3FlV1b';
    private readonly EMAIL_INDEX = 0;
    private readonly AUTHORIZATION_INDEX = 1;
    private readonly IS_GLOBAL_INDEX = 2;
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
        forkJoin([
            this.publisherAccountService.getAccount(),
            this.publisherAccountService.getSsoToken(),
            this.publisherAccountService.accountSettingsChecking(),
        ]).subscribe({
            next: ([account, ssoToken, checkingResponse]) => {
                this.account = account;
                this.isBankAccountFullFilled = checkingResponse.isBankAccountValid;
                const decryptedToken = this.cryptoService.decryptAES256(decodeURIComponent(ssoToken), this.aes256SuperSignInKey, this.aes256SuperSignInIV);
                this.publisherDashboarUrl = this.publisherDashboarUrl + this.generateToken(decryptedToken);
                this.isSingleSignOn = this.localStorageService.getBooleanItem(localStorageName.isSingleSignOn);
                this.hideLoader();
            },
            error: error => {
                this.hideLoader();
            }
        });
        this.referralService.isReferralAvailable().subscribe(
            response => {
                this.isReferralAvailable = response;
            }
        );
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
        const splitToken = decryptedToken.split(':');
        const email = splitToken[this.EMAIL_INDEX];
        const authorization = splitToken[this.AUTHORIZATION_INDEX].substring( 0, 64 );
        const isGlobal = splitToken[this.IS_GLOBAL_INDEX];
        const isUserSingleSignIn = true;
        return encodeURIComponent( this.cryptoService.encryptAES256Base64(
            `${email}:${authorization}:${isGlobal}:${isUserSingleSignIn}`,
            this.aes256SuperSignInKey,
            this.aes256SuperSignInIV ) );
    }
}
