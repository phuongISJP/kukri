import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {
    AuthService,
    CryptoService,
    JwtService,
    LocalStorageService,
    SiteService
} from '../../shared/services';
import { localStorageName,} from '../../shared/constants';
import * as uuid from 'uuid';

@Component({
    templateUrl: 'super-sign-in.component.html'
})

export class SuperSignInComponent {

    private aes256SuperSignInKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SuperSignInIV: string = 'iv29V5ziYK3FlV1b';
    private readonly NUMBER_OF_PARAMETERS_TOKEN = 4;
    private readonly EMAIL_INDEX = 0;
    private readonly AUTHORIZATION_INDEX = 1;
    private readonly IS_GLOBAL_INDEX = 2;
    private readonly SITE_ID_INDEX = 3;

    constructor(
            private activatedRoute: ActivatedRoute,
            private router: Router,
            private cryptoService: CryptoService,
            private authService: AuthService,
            private jwtService: JwtService,
            private localStorageService: LocalStorageService,
            private siteService: SiteService) {
    }

    ngOnInit() {
        let correlationId = uuid.v4();
        try {
            let token = this.activatedRoute.snapshot.queryParams['token'];
            let splitToken = this.cryptoService.decryptAES256(token, this.aes256SuperSignInKey, this.aes256SuperSignInIV).split(":");
            let email = splitToken[this.EMAIL_INDEX];
            let authorization = splitToken[this.AUTHORIZATION_INDEX].substring(0, 64);
            const isGlobal = splitToken[this.IS_GLOBAL_INDEX] && splitToken[this.IS_GLOBAL_INDEX] === 'true' ? true : false;
            this.authService.signOut();
            this.saveSingleSignOn( splitToken.length === this.NUMBER_OF_PARAMETERS_TOKEN && splitToken[this.SITE_ID_INDEX] == "true");
            this.authService.authenticate( email, authorization, correlationId, null, isGlobal).subscribe(
                success => {
                    this.jwtService.loadAuthInfo();
                    this.saveSiteId(splitToken[this.SITE_ID_INDEX]);
                    this.router.navigate( ['/dashboard'] );
                },
                error => {
                    this.router.navigate( ['/'] );
                }
            );
        } catch (e) {
            console.error(`[${correlationId}] :  ${e}`);
            this.router.navigate( ['/'] );
        }
    }

    saveSingleSignOn( isUserSingleSignIn: boolean ) {
        this.localStorageService.setBooleanItem( localStorageName.isSingleSignOn, isUserSingleSignIn );
    }

    saveSiteId(siteId: string) {
        if (siteId && siteId != 'true') {
            this.siteService.setCurrentSiteId(Number(siteId));
        }
    }
}