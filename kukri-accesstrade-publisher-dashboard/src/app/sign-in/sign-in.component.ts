import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from 'ng2-translate';
import { StringService, AuthService, JwtService } from '../shared/services';
import { localStorageName, availableLanguages } from '../shared/constants';
import { SignIn } from '../shared/models';
import {LocalizationService} from "../shared/services/common/localization.service";

@Component( {
    templateUrl: 'sign-in.component.html'
})

export class SignInComponent {

    account: SignIn = new SignIn();
    isLoading: boolean = false;
    isAccountAuthFailed: boolean = false;
    isRemembered : boolean = false;
    currentLanguageName: string;
    langAvailable:{};
    constructor(
        private stringService: StringService,
        private authService: AuthService,
        private jwtService: JwtService,
        private router: Router,
        private translate: TranslateService,
        private localizationSerivce: LocalizationService
    ) {}

    ngOnInit() {
        this.langAvailable = availableLanguages;
        this.setCurrentLanguageName();
        this.authService.signOut();
        
        let accountName: string = localStorage.getItem( localStorageName.accountName );
        if ( accountName != null) {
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
                this.router.navigate( ['/dashboard'] );
            },
            error => {
                this.isAccountAuthFailed = true;
                this.isLoading = false;
            }
        );
    }
    setCurrentLanguageName(){
        this.currentLanguageName = this.localizationSerivce.getCurrentLanguageName();
    }
    setLanguage(toLang : string):void{
        this.localizationSerivce.setLanguage(toLang);
        this.setCurrentLanguageName();
    }
}