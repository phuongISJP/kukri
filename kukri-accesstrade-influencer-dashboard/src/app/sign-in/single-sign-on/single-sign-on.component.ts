import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BaseComponent } from '../../shared/components/base.component';
import { localStorageName, socialNetworkType,} from '../../shared/constants';
import { InfluencerUser } from '../../shared/models';
import {
    AuthService as AccessTradeAuthService,
    CryptoService,
    JwtService,
    LocalStorageService
} from '../../shared/services';

@Component( {
    templateUrl: './single-sign-on.component.html'
} )

export class SingleSignOnComponent {

    private aes256SingleSignOnKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SingleSignOnIv: string = 'iv29V5ziYK3FlV1b';

    countryCode: string = '';

    constructor(
        private activatedRoute: ActivatedRoute,
        private router: Router,
        private accessTradeAuthService: AccessTradeAuthService,
        private jwtService: JwtService,
        private cryptoService: CryptoService,
        private localStorageService: LocalStorageService ) {
    }

    ngOnInit() {
        const encryptSocialNetworkId = this.activatedRoute.snapshot.queryParams[ 'id' ];
        const socialNetworkId = this.cryptoService.decryptAES256( encryptSocialNetworkId, this.aes256SingleSignOnKey, this.aes256SingleSignOnIv );
        this.countryCode = this.activatedRoute.snapshot.queryParams[ 'country' ];
        this.saveCountryCode();
        this.accessTradeAuthService.authenticateOauth( this.createUser( socialNetworkId ) )
            .subscribe(
                success => {
                    this.jwtService.loadAuthInfo();
                    this.saveSingleSignOn();
                    this.router.navigate( ['/dashboard'] );
                },
                error => {
                    console.log( 'Error occurs while single sign on: ' + error );
                    this.router.navigate( ['/user-redirection'] );
                }
        );
    }

    createUser( socialNetworkId: string ): InfluencerUser {
        const influencerUser: InfluencerUser = new InfluencerUser();
        influencerUser.countryCode = this.countryCode;
        influencerUser.socialNetworkId = socialNetworkId;
        influencerUser.socialNetworkType = socialNetworkType.google;
        return influencerUser;
    }

    saveCountryCode() {
        this.localStorageService.setItem( localStorageName.countryCode, this.countryCode );
        this.jwtService.setTimestampApiPath( this.countryCode );
    }

    saveSingleSignOn() {
        this.localStorageService.setItem( localStorageName.isSingleSignOn, 'isSingleSignOn' );
    }
}
