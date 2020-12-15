import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService, JwtService } from '../shared/services';
import { availableLanguages, localStorageName } from '../shared/constants';
import { SignIn } from '../shared/models';

@Component( {
    templateUrl: 'sign-in.component.html'
})

export class SignInComponent {

    account: SignIn = new SignIn();
    isLoading: boolean = false;
    isAccountAuthFailed: boolean = false;
    isRemembered: boolean = false;
    langAvailable: {};
    private redirectUrl: string;

    constructor( private authService: AuthService,
                 private jwtService: JwtService,
                 private router: Router, private activatedRoute: ActivatedRoute ) {
    }

    ngOnInit() {
        this.langAvailable = availableLanguages;
        this.authService.signOut();
        this.redirectUrl = this.activatedRoute.snapshot.queryParams['redirectUrl'];
        let accountName: string = localStorage.getItem( localStorageName.accountName );
        if ( accountName != null ) {
            this.account.name = accountName;
            this.isRemembered = true;
        }
    }

    signIn() {
        this.isAccountAuthFailed = false;
        this.isLoading = true;

        if ( !this.account.name || !this.account.password ) {
            this.isLoading = false;
            return;
        }

        if (this.isRemembered) {
            localStorage.setItem( localStorageName.accountName, this.account.name );
        } else {
            localStorage.removeItem( localStorageName.accountName );
        }

        this.authService.signIn( this.account.name, this.account.password ).subscribe(
            success => {
                this.jwtService.loadAuthInfo();
                if ( this.redirectUrl === undefined ) {
                    this.router.navigate( ['/dashboard'] );
                } else {
                    this.router.navigate( [this.redirectUrl] );
                }
            },
            error => {
                this.isAccountAuthFailed = true;
                this.isLoading = false;
            }
        );
    }
}