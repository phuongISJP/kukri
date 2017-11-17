import { Component } from '@angular/core';
import { LocalizationService } from '../../shared/services/';
import { env } from '../../../environments/environment';
import { LocalStorageService } from "../../shared/services/common/local-storage.service";
import { localStorageName } from "../../shared/constants/";
import { TranslateService } from 'ng2-translate';
import { FAQ } from '../../shared/models';

@Component( {
    templateUrl: 'faq.component.html'
})

export class FaqComponent {

    FAQ: FAQ[] = [];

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
                this.loopAndSetValues( "faqSet1Question", "faqSet1Answer" );
            } else if ( env.isFAQSet2TemplateEnabled ) {
                this.loopAndSetValues( "faqSet2Question", "faqSet2Answer" );
            } else if ( env.isFAQSet3TemplateEnabled ) {
                this.loopAndSetValues( "faqSet3Question", "faqSet3Answer" );
            }
            
        } else {
            this.loopAndSetValues( "faqQuestion", "faqAnswer" );
        }

    }

    loopAndSetValues ( questionPrefix: string, answerPrefix: string ) {

        let totalFaqQuestions: number = 8;
        let minimumAmountParamIndex: number = 6;
        let emailParamIndex: number = 7;
        
        for ( let i: number = 0; i < totalFaqQuestions; i++ ) {
            this.FAQ[i] = new FAQ();
            this.FAQ[i].question = questionPrefix + (i+1);
            this.FAQ[i].answer = answerPrefix + (i+1);

            if ( i == minimumAmountParamIndex ) {
                this.FAQ[i].parameter = env.minimumAmount + " " + env.currencyCode;
            } else if ( i == emailParamIndex ) {
                this.FAQ[i].parameter = env.supportTeamEmailAddress;
            }
        }
    }

}
