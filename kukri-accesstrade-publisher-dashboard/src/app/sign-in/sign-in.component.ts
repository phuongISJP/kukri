import { Component } from '@angular/core';
import { Http, Headers } from '@angular/http';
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

    constructor( private http: Http, private stringService: StringService, private authService: AuthService, private router: Router ) { }

    ngOnInit() {
        this.authService.signOut();
    }

    signIn() {
        this.isAccountAuthFailed = false;
        this.isLoading = true;

        if (!this.account.id || !this.account.password) {
            this.isLoading = false;
            return;
        }
        
        this.stringService.hashSha256( this.account.id + ':' + this.stringService.hashMd5( this.account.password ) ).then(
            ( authorization: string ) => {
                let headerList: Headers = new Headers();
                headerList.append( 'Authorization', authorization );
                
                this.authService.signIn(this.account.id, authorization).subscribe(
                        success => {
                            this.router.navigate( ['/dashboard'] );
                        },
                        error => {
                            this.isAccountAuthFailed = true;
                            this.isLoading = false;
                        }
                );
            }
        );
    }
}