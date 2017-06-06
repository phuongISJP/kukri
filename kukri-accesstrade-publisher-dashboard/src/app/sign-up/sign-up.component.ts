import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateService } from 'ng2-translate';

import { termsOfServiceUrl } from '../shared/constants';
import { SignUpIndividual, SignUpCorporation } from '../shared/models';
import { AuthService, StringService} from '../shared/services';
import { env } from '../../environments/environment';
import {LanguageSwitchService} from "../shared/services/switch-lang/language-switch.service";

@Component( {
    templateUrl: 'sign-up.component.html'
})

export class SignUpComponent {
    corporateName: string = '';
    lastName: string = '';
    firstName: string = '';
    siteName: string = '';
    siteUrl: string = '';
    email: string = '';
    password: string = '';
    passwordConfirmation: string = '';
    isAgreed: boolean = true;
    publisherTermsOfServiceUrl: string = `${termsOfServiceUrl}ACCESSTRADE_${env.countryCode}_TOS_FOR_PUBLISHER.pdf`;
    currentLanguageName: string;
    langAvailable:{};

    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private stringService: StringService,
        private authService: AuthService,
        private translate: TranslateService,
        private changeLang: LanguageSwitchService
    ) {
        this.setCurrentLanguageName();
        this.langAvailable = this.changeLang.availableLanguagesPublic;
    }

    signUpCorporation() {
        this.isLoading = true;
        this.isFailed = false;

        let account: SignUpCorporation = new SignUpCorporation(); 
        account.corporateName = this.corporateName;
        account.lastName = this.lastName;
        account.firstName = this.firstName;
        account.siteName = this.siteName;
        account.siteUrl = this.siteUrl;
        account.email = this.email;
        account.password = this.stringService.hashMd5(this.password);
        
        this.authService.signUpCorporation( account ).subscribe(
            ( isSignedUp: boolean ) => {
                this.router.navigate(['/sign-up/activate-account']);
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
    
    signUpIndividual() {
        this.isLoading = true;
        this.isFailed = false;

        let account: SignUpIndividual = new SignUpIndividual();
        account.siteName = this.siteName;
        account.siteUrl = this.siteUrl;
        account.email = this.email;
        account.password = this.stringService.hashMd5(this.password);
        
        this.authService.signUpIndividual( account ).subscribe(
            ( isSignedUp: boolean ) => {
                this.router.navigate(['/sign-up/activate-account']);
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
    setCurrentLanguageName(){
        this.currentLanguageName = this.changeLang.getCurrentLanguageName();
    }
    setLanguage(toLang : string):void{
        this.changeLang.setLanguage(toLang);
        this.setCurrentLanguageName();
    }
}