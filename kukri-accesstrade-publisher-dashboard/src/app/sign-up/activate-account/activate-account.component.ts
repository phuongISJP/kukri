import { Component } from '@angular/core';

import { AuthService } from '../../shared/services';

@Component( {
    templateUrl: 'activate-account.component.html'
})

export class ActivateAccountComponent {
    activationCode: string = '';

    isLoading: boolean = false;
    isFailed: boolean = false;
    isActivated: boolean = false;

    constructor( private authService: AuthService ) {}

    activate() {
        this.isLoading = true;
        this.isFailed = false;

        this.authService.activate( this.activationCode ).subscribe(
            ( isActivated: boolean ) => {
                this.isFailed = !isActivated;
                this.isActivated = isActivated;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

}