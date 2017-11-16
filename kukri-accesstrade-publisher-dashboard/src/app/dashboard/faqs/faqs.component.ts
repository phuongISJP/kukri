import { Component } from '@angular/core';
import { LocalizationService } from '../../shared/services/';
import { env } from '../../../environments/environment';
import { LocalStorageService } from "../../shared/services/common/local-storage.service";
import { localStorageName } from "../../shared/constants/";
import { TranslateService } from 'ng2-translate';

@Component( {
    templateUrl: 'faqs.component.html'
})

export class FaqsComponent {
    param: any = [];
    question: any = [];
    answer: any = [];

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
        let email: string;
        let currencyAmount: string;

        if ( language == 'en' ) {

            if ( env.isFAQSet1TemplateEnabled ) {
                for ( let i: number = 0; i < 8; i++) {
                    this.question[i] = "faqSet1Question" + (i+1);
                    this.answer[i] = "faqSet1Answer" + (i+1);
                }
            } else if ( env.isFAQSet2TemplateEnabled ) {
                for ( let i: number = 0; i < 8; i++) {
                    this.question[i] = "faqSet2Question" + (i+1);
                    this.answer[i] = "faqSet2Answer" + (i+1);
                }
            } else if ( env.isFAQSet3TemplateEnabled ) {
                for ( let i: number = 0; i < 8; i++) {
                    this.question[i] = "faqSet3Question" + (i+1);
                    this.answer[i] = "faqSet3Answer" + (i+1);
                }
            }
            
        } else {
            for ( let i: number = 0; i < 8; i++) {
                this.question[i] = "faqQuestion" + (i+1);
                this.answer[i] = "faqAnswer" + (i+1);
            }
        }            

        if ( env.countryCode ==  'ID') {
            email = "info@accesstrade.co.id";
            currencyAmount = "200000 IDR";
        } else if ( env.countryCode == 'TH' ) {
            email = "support@accesstrade.co.th";
            currencyAmount = "500 THB";
        }else if ( env.countryCode == 'VN' ) {
            email = "support@accesstrade.vn";
            currencyAmount = "200000 VND";
        }

        this.param["faqs.email"] = email;
        this.param["faqs.currencyAmount"] = currencyAmount;
    }

}
