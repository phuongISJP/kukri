import { Component, Input } from '@angular/core';
import { AuthService } from '../../shared/services'
import { Recovery } from '../../shared/models' 
import { TranslateService } from 'ng2-translate';
import {LanguageSwitchService} from "../../shared/services/switch-lang/language-switch.service";

@Component({
    templateUrl: 'reset-password.component.html'
})

export class ResetPasswordComponent {
    
    isIncorrectRecoveryCode:boolean;
    isShowingGuideMessage:boolean = true;
    isLoading: boolean = true;
    isReset: boolean = false;
    recovery:Recovery = new Recovery();
    currentLanguageName: string;
    langAvailable:{};

    constructor(private authService:AuthService, private translate: TranslateService, private changeLang: LanguageSwitchService) {}
    
    ngOnInit() {
        this.currentLanguage();
        this.langAvailable = this.changeLang.langAvailable;
        this.isLoading = false;
    }
    
    sendRecoveryCode() {
        this.isIncorrectRecoveryCode = false;
        this.isShowingGuideMessage = false;
        this.isLoading = true;
        this.authService.resetPassword(this.recovery).subscribe(
            success => {
                this.isLoading = false;
                this.isReset = true;
            },
            error => {
                this.isIncorrectRecoveryCode = true;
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