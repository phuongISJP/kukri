import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { localStorageName, defaultLanguageByCountryCode} from '../../shared/constants';
import {
    AuthService as AccessTradeAuthService,
    CryptoService,
    JwtService,
    LocalStorageService,
    LocalizationService, SiteService
} from '../../shared/services';

@Component( {
    templateUrl: './single-sign-on.component.html'
} )

export class SingleSignOnComponent {

    countryCode: string = '';
    private aes256SingleSignOnKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SingleSignOnIv: string = 'iv29V5ziYK3FlV1b';
    siteIdIndex = 3;

    constructor(
        private activatedRoute: ActivatedRoute,
        private router: Router,
        private accessTradeAuthService: AccessTradeAuthService,
        private jwtService: JwtService,
        private cryptoService: CryptoService,
        private localStorageService: LocalStorageService,
        private localizationService: LocalizationService,
        private siteService: SiteService
        ) {
    }

    ngOnInit() {
        const token = this.activatedRoute.snapshot.queryParams[ 'token' ];
        if(token){
            const splitToken = this.cryptoService.decryptAES256( token, this.aes256SingleSignOnKey, this.aes256SingleSignOnIv ).split( ":" );
            this.countryCode = splitToken[2];
            this.saveCountryCode();
            this.accessTradeAuthService.validateToken(token)
            .subscribe(
                    response => {
                    this.accessTradeAuthService.saveAuthInfo( response );
                    this.countryCode = response.countryCode;
                    this.saveCountryCode();
                    this.setLanguageByCountryCode( this.countryCode.toLowerCase() );
                    this.jwtService.loadAuthInfo();
                    this.saveSingleSignOn(response.isUserSingleSignIn);
                    this.saveSiteId(splitToken[this.siteIdIndex]);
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

    setLanguageByCountryCode( countryCode: string ) {
        this.localizationService.setLanguage( defaultLanguageByCountryCode.find( item => item.name === countryCode ).value );
    }

    saveSiteId( siteId: string ) {
        if ( siteId && siteId !== 'true' ) {
            this.siteService.setCurrentSiteId( Number( siteId ) );
        }
    }
}
