import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CryptoService, AuthService, JwtService } from '../../shared/services';
import { PopupConfiguration } from "../../shared/models";
import { defaultPopupActionsButtonName, defaultPopupOptions } from "../../shared/constants";

@Component( {
    templateUrl: 'super-sign-in.component.html'
} )

export class SuperSignInComponent {
    popupConfiguration = new PopupConfiguration();
    isVisible = false;

    private aes256SuperSignInKey: string = 'UryQp3bSYwEmK2XeB4Nw8BdUaGq56Ref';
    private aes256SuperSignInIV: string = 'iv29V5ziYK3FlV1b';

    constructor( private activatedRoute: ActivatedRoute, private router: Router, private cryptoService: CryptoService, private authService: AuthService, private jwtService: JwtService ) {
    }

    ngOnInit() {
        try {
            let token = this.activatedRoute.snapshot.queryParams['token'];
            let splitToken = this.cryptoService.decryptAES256( token, this.aes256SuperSignInKey, this.aes256SuperSignInIV ).split( ":" );
            let email = splitToken[0];
            let authorization = splitToken[1].substring( 0, 64 );

            this.authService.authenticate( email, authorization ).subscribe(
                success => {
                    this.authService.signOut();
                    this.jwtService.loadAuthInfo();
                    this.router.navigate( [this.activatedRoute.snapshot.queryParams['redirectUri']] );
                },
                error => {
                    this.showErrorMessagePopup();
                }
            );
        } catch ( e ) {
            console.log( e );
            this.showErrorMessagePopup();
        }
    }

    showErrorMessagePopup(): void {
        this.popupConfiguration.title = defaultPopupOptions.authenticationFailedTitle;
        this.popupConfiguration.message = defaultPopupOptions.authenticationFailedMessage;
        this.popupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.popupConfiguration.isActionConfirmationButtonLeft = false;
        this.isVisible = true;
    }

    confirmPopup( isConfirmed: boolean ) {
        this.isVisible = false;
        this.closeBrowserWindow();
    }

    closeBrowserWindow(): void {
        window.close();
    }
}