import { Component } from '@angular/core';
import { env } from '../../../environments/environment';
import { TranslateService } from 'ng2-translate';
import { FAQ, FaqDetails  } from '../../shared/models';
import { CountryService } from "../../shared/services/account-settings/country.service";

@Component( {
    templateUrl: 'faq.component.html'
})

export class FaqComponent {

    FAQ: FAQ[] = [];
    faqDetails: FaqDetails = new FaqDetails();
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor( private translateService: TranslateService, private countryService: CountryService ) {
    }

    ngOnInit() {
        this.isLoading = true;
        this.countryService.getFaqDetails().subscribe(
            ( faqDetails: FaqDetails ) => {
                this.faqDetails = faqDetails;
                this.setFAQTemplateKeys();
                this.updateFAQTemplateKeysOnLanguageChange();
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
                this.isFailed = true;
            }
        )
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
        let countryCode: string = this.getEnvironmentCountryCode();
        let publisherCountryCode: string = this.faqDetails.countryCode;
        
        for ( let i: number = 0; i < totalFaqQuestions; i++ ) {
            this.FAQ[i] = new FAQ();
            this.FAQ[i].question = "faqQuestion" + (i+1) + countryCode;
            this.FAQ[i].answer = "faqAnswer" + (i+1) + countryCode;

            if ( i == minimumAmountParamIndex ) {
                this.FAQ[i].answer = "faqAnswer" + ( i + 1 ) + countryCode + "_" + publisherCountryCode;
                this.FAQ[i].parameter = this.faqDetails.minimumAmount;
            } else if ( i == emailParamIndex ) {
                this.FAQ[i].answer = "faqAnswer" + ( i + 1 ) + countryCode + "_" + publisherCountryCode;
                this.FAQ[i].parameter = this.faqDetails.supportTeamEmailAddress;
            }
        }

    }

    /**
     * Made public for testing.
     */
    getEnvironmentCountryCode(): string {
        return env.countryCode;
    }
}
