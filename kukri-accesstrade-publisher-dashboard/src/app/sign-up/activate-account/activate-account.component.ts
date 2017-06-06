import { Component } from '@angular/core';
import { TranslateService } from 'ng2-translate';

import { AuthService } from '../../shared/services';
import {LanguageSwitchService} from "../../shared/services/switch-lang/language-switch.service";

@Component( {
    templateUrl: 'activate-account.component.html'
})

export class ActivateAccountComponent {
    activationCode: string = '';

    isLoading: boolean = false;
    isFailed: boolean = false;
    isActivated: boolean = false;
    currentLanguageName: string;
    langAvailable:{};

    constructor( private authService: AuthService, private translate: TranslateService, private changeLang: LanguageSwitchService ) {
        this.currentLanguage();
        this.langAvailable = this.changeLang.langAvailable;
    }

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
    currentLanguage(){
        this.currentLanguageName = this.changeLang.getCurrentLanguage();
    }
    changeLange(toLang : string):void{
        this.changeLang.setLang(toLang);
        this.currentLanguage();
    }
}