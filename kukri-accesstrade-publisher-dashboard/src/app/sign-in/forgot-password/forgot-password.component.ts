import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services';
import { Email } from '../../shared/models';
import { TranslateService } from 'ng2-translate';
import {LanguageSwitchService} from "../../shared/services/switch-lang/language-switch.service";

@Component({
    templateUrl: 'forgot-password.component.html'
})

export class ForgotPasswordComponent {
    email: Email = new Email();
    isIncorrectEmail:boolean = false;
    isShowingGuideMessage:boolean = true;
    isLoading: boolean = true;
    currentLanguageName: string;
    langAvailable:{};

    constructor(private authService:AuthService, private router:Router, private translate: TranslateService, private changeLang: LanguageSwitchService) { }
    
    ngOnInit() {
        this.currentLanguage();
        this.langAvailable = this.changeLang.langAvailable;
        this.isLoading = false;
    }

    sendEmail() {
        this.isIncorrectEmail = false;
        this.isShowingGuideMessage = false;
        this.isLoading = true;
        this.authService.sendRecoveryCodeByEmail(this.email).subscribe(
            success => {
                this.router.navigate( ['/sign-in/reset-password'] );
            },
            error => {
                this.isIncorrectEmail = true;
                this.isLoading = false;
            }
        );
    }
    currentLanguage(){
        this.currentLanguageName = this.changeLang.getCurrentLanguage();
    }
    changeLange(toLang : string):void{
        this.changeLang.setLang(toLang);
        this.currentLanguage();
    }
}