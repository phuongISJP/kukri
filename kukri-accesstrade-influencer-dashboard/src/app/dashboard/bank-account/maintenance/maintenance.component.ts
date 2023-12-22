import {Component, OnInit} from '@angular/core';
import {env} from '../../../../environments/environment';
import {CryptoService, localStorageName, PublisherAccountService} from '../../../shared';


@Component({
    templateUrl: './maintenance.component.html',
    styleUrls: ['./maintenance.component.scss']
})
export class MaintenanceComponent implements OnInit {
    private aes256SuperSignInKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SuperSignInIV: string = 'iv29V5ziYK3FlV1b';
    private readonly EMAIL_INDEX = 0;
    private readonly AUTHORIZATION_INDEX = 1;
    private readonly IS_GLOBAL_INDEX = 2;

    publisherDashboardUrl: string = this.getPublisherDashboardUrl();

    constructor(
        private cryptoService: CryptoService,
        private publisherAccountService: PublisherAccountService,
    ) {
    }

    ngOnInit() {
        this.publisherAccountService.getSsoToken().subscribe(ssoToken => {
            const decryptedToken = this.cryptoService.decryptAES256(decodeURIComponent(ssoToken), this.aes256SuperSignInKey, this.aes256SuperSignInIV);
            this.publisherDashboardUrl = this.publisherDashboardUrl + this.generateToken(decryptedToken);
        });
    }

    getPublisherDashboardUrl() {
        return env.publisherDashboardUrls[localStorage.getItem(localStorageName.countryCode)] + `#/sign-in/super-sign-in?token=`;
    }

    generateToken(decryptedToken: string): string {
        const splitToken = decryptedToken.split(':');
        const email = splitToken[this.EMAIL_INDEX];
        const authorization = splitToken[this.AUTHORIZATION_INDEX].substring(0, 64);
        const isGlobal = splitToken[this.IS_GLOBAL_INDEX];
        const isUserSingleSignIn = true;
        return encodeURIComponent(this.cryptoService.encryptAES256Base64(
            `${email}:${authorization}:${isGlobal}:${isUserSingleSignIn}`,
            this.aes256SuperSignInKey,
            this.aes256SuperSignInIV));
    }

    goBack() {
        window.history.back();
    }
}
