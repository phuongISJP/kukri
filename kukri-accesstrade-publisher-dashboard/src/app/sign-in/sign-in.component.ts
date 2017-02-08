import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StringService, AuthService } from '../shared/services';
import { Account } from '../shared/models';

@Component( {
    templateUrl: 'sign-in.component.html'
})

export class SignInComponent {

    account: Account = new Account();
    isLoading: boolean = false;
    isAccountAuthFailed: boolean = false;

    constructor( private stringService: StringService, private authService: AuthService, private router: Router ) { }

    ngOnInit() {
        this.authService.signOut();
    }

    signIn() {
        this.isAccountAuthFailed = false;
        this.isLoading = true;

        if ( !this.account.signInName || !this.account.password ) {
            this.isLoading = false;
            return;
        }

        this.authService.signIn( this.account.signInName, this.account.password ).subscribe(
            success => {
                this.router.navigate( ['/dashboard'] );
            },
            error => {
                this.isAccountAuthFailed = true;
                this.isLoading = false;
            }
        );
    }
}