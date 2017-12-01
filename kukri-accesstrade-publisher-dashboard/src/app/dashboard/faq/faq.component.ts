import { Component } from '@angular/core';
import { LocalizationService } from '../../shared/services/';
import { env } from '../../../environments/environment';
import { localStorageName } from "../../shared/constants/";
import { TranslateService } from 'ng2-translate';
import { FAQ } from '../../shared/models';

@Component( {
    templateUrl: 'faq.component.html'
})

export class FaqComponent {

    FAQ: FAQ[] = [];

    constructor ( private localizationService: LocalizationService, private translateService: TranslateService ) { 
        this.setFAQTemplateKeys();
        this.updateFAQTemplateKeysOnLanguageChange();
    }

    updateFAQTemplateKeysOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            this.setFAQTemplateKeys();
        } );
    }

    setFAQTemplateKeys() {

        let totalFaqQuestions: number = 8;
        let minimumAmountParamIndex: number = 6;
        let emailParamIndex: number = 7;
        let countryCode: string = env.countryCode;
        
        for ( let i: number = 0; i < totalFaqQuestions; i++ ) {
            this.FAQ[i] = new FAQ();
            this.FAQ[i].question = "faqQuestion" + (i+1) + countryCode;
            this.FAQ[i].answer = "faqAnswer" + (i+1) + countryCode;

            if ( i == minimumAmountParamIndex ) {
                this.FAQ[i].parameter = env.minimumAmount + "";
            } else if ( i == emailParamIndex ) {
                this.FAQ[i].parameter = env.supportTeamEmailAddress;
            }
        }

    }

}
