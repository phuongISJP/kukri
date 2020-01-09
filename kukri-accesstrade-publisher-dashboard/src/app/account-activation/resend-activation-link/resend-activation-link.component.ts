import { Component, Input } from '@angular/core';
import { AuthService, PublisherAccountService, LocalStorageService } from '../../shared/services';
import { Email } from '../../shared/models';
import { TranslateService } from '@ngx-translate/core';
import { Response } from "@angular/http";
import {
    ResponseStatusCodes,
    localStorageName
} from '../../shared/constants';

@Component( {
    templateUrl: 'resend-activation-link.component.html'
} )

export class ResendActivationLinkComponent {
    email: Email = new Email();
    isIncorrectEmail: boolean = false;
    isBadRequest: boolean = false;
    isShowingSuccessMessage: boolean = false;
    isLoading: boolean = false;

    constructor( private authService: AuthService, private translate: TranslateService,
        private localStorageService: LocalStorageService,
        private publisherAccountService: PublisherAccountService ) { }

    ngOnInit() {
        let userUid: string = this.localStorageService.getStringItem( localStorageName.userUid );
        let secretKey: string = this.localStorageService.getStringItem( localStorageName.secretKey );
        if ( userUid != null && secretKey != null ) {
            this.isLoading = true;
            this.publisherAccountService.getEmail().subscribe(
                ( email: string ) => {
                    this.email.email = email;
                    this.isLoading = false;
                },
                ( error: Response ) => {
                    this.isLoading = false;
                }
            );
        }
    }

    resendActivationLinkEmail() {
        this.isIncorrectEmail = false;
        this.isShowingSuccessMessage = false;
        this.isLoading = true;
        this.isBadRequest = false;
        this.authService.resendActivationLinkByEmail( this.email ).subscribe(
            success => {
                this.isShowingSuccessMessage = true;
                this.isLoading = false;
            },
            ( error: Response ) => {
                if ( error.status == ResponseStatusCodes.notFound ) {
                    this.isIncorrectEmail = true;
                } else {
                    this.isBadRequest = true;
                }
                this.isLoading = false;
            }
        );
    }
}