import { Component } from '@angular/core';
import { LocalizationService } from '../../shared/services/';
import { env } from '../../../environments/environment';
import { LocalStorageService } from "../../shared/services/common/local-storage.service";
import { localStorageName } from "../../shared/constants/";
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'faq.component.html'
})

export class FaqComponent {
    params: string[] = [];
    questions: string[] = [];
    answers: string[] = [];

    constructor ( private localizationService: LocalizationService, private localStorageService: LocalStorageService, private translateService: TranslateService ) { 
        this.setFAQTemplateKeys();
        this.updateFAQTemplateKeysOnLanguageChange();
    }

    updateFAQTemplateKeysOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            this.setFAQTemplateKeys();
        } );
    }

    setFAQTemplateKeys() {
        let language: string = this.localStorageService.getStringItem(localStorageName.locale); 

        if ( language == 'en' ) {

            if ( env.isFAQSet1TemplateEnabled ) {
                for ( let i: number = 0; i < 8; i++) {
                    this.questions[i] = "faqSet1Question" + (i+1);
                    this.answers[i] = "faqSet1Answer" + (i+1);
                }
            } else if ( env.isFAQSet2TemplateEnabled ) {
                for ( let i: number = 0; i < 8; i++) {
                    this.questions[i] = "faqSet2Question" + (i+1);
                    this.answers[i] = "faqSet2Answer" + (i+1);
                }
            } else if ( env.isFAQSet3TemplateEnabled ) {
                for ( let i: number = 0; i < 8; i++) {
                    this.questions[i] = "faqSet3Question" + (i+1);
                    this.answers[i] = "faqSet3Answer" + (i+1);
                }
            }
            
        } else {
            for ( let i: number = 0; i < 8; i++) {
                this.questions[i] = "faqQuestion" + (i+1);
                this.answers[i] = "faqAnswer" + (i+1);
            }
        }

        this.params["faq.email"] = env.email;
        this.params["faq.currencyAmount"] = env.minimumAmount + " " + env.currencyCode ;
    }

}
