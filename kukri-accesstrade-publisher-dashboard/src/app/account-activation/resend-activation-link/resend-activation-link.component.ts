import { Component, Input } from '@angular/core';
import { AuthService, PublisherAccountService } from '../../shared/services';
import { Email } from '../../shared/models';
import { TranslateService } from '@ngx-translate/core';
import { Response } from "@angular/http";
import {
    ResponseStatusCodes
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
        private publisherAccountService: PublisherAccountService ) { }

    ngOnInit() {
        if ( this.authService.isSignedIn()) {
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