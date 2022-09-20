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
import * as uuid from 'uuid';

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
        const token = this.activatedRoute.snapshot.queryParams[ 'token' ];
        const splitToken = this.cryptoService.decryptAES256( token, this.aes256SingleSignOnKey, this.aes256SingleSignOnIv ).split( ":" );
        this.countryCode = splitToken[1];
        this.saveCountryCode();
        const correlationId = this.getCorrelationId();
        this.accessTradeAuthService.authenticateOauth( this.createUser( splitToken[0] ), correlationId )
            .subscribe(
                success => {
                    this.jwtService.loadAuthInfo();
                    this.saveSingleSignOn();
                    this.router.navigate( ['/dashboard'] );
                },
                error => {
                    console.log( 'Error occurs while single sign on: ' + error );
                    this.redirectWithQueryParams( '/user-redirection' );
                }
        );
    }

    redirectWithQueryParams( targetPath: string ) {
        this.router.navigate( [targetPath], {
            relativeTo: this.activatedRoute,
            queryParams: this.activatedRoute.snapshot.queryParams,
            queryParamsHandling: 'merge',
        } );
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
        this.localStorageService.setBooleanItem( localStorageName.isSingleSignOn, true );
    }

    getCorrelationId(): string {
        return uuid.v4();
    }
}
