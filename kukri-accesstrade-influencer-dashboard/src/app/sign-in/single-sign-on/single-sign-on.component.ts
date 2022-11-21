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
        if(token){
            this.accessTradeAuthService.validateToken(token)
            .subscribe(
                    response => {
                    this.accessTradeAuthService.saveAuthInfo( response );
                    this.countryCode = response.countryCode;
                    this.saveCountryCode();
                    this.jwtService.loadAuthInfo();
                    this.saveSingleSignOn(response.isUserSingleSignIn);
                    this.router.navigate( ['/dashboard'] );
                },
                error => {
                    console.log( 'Error occurs while single sign on: ' + error );
                    this.redirectWithQueryParams( '/user-redirection' );
                }
        );
        }
    }

    redirectWithQueryParams( targetPath: string ) {
        this.router.navigate( [targetPath], {
            relativeTo: this.activatedRoute,
            queryParams: this.activatedRoute.snapshot.queryParams,
            queryParamsHandling: 'merge',
        } );
    }

    saveCountryCode() {
        this.localStorageService.setItem( localStorageName.countryCode, this.countryCode );
        this.jwtService.setTimestampApiPath( this.countryCode );
    }

    saveSingleSignOn( isUserSingleSignIn: boolean ) {
        this.localStorageService.setBooleanItem( localStorageName.isSingleSignOn, isUserSingleSignIn );
    }
}
