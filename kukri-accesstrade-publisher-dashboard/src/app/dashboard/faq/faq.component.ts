import { Component } from '@angular/core';
import { env } from '../../../environments/environment';
import { TranslateService } from '@ngx-translate/core';
import { FAQ, FaqDetails  } from '../../shared/models';
import { CountryService, LocalizationService, PagesService } from '../../shared/services';
import { countryCodes, faqAnswer, faqNewbie, faqQuestion } from 'src/app/shared';

@Component( {
    templateUrl: 'faq.component.html',
    styleUrls: ['./faq.component.scss']
})

export class FaqComponent {

    FAQ: FAQ[] = [];
    faqDetails: FaqDetails = new FaqDetails();
    isLoading: boolean = false;
    isFailed: boolean = false;

    constructor(
        private translateService: TranslateService,
        private countryService: CountryService,
        private localizationService: LocalizationService,
        private pagesService: PagesService
    ) {
        this.pagesService.pageTitle.next( 'FAQ' );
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
        );
    }

    updateFAQTemplateKeysOnLanguageChange() {
        this.translateService.onLangChange.subscribe( () => {
            this.setFAQTemplateKeys();
        } );
    }

    setFAQTemplateKeys() {

        let countryCode: string = this.getEnvironmentCountryCode();
        let publisherCountryCode: string = this.faqDetails.countryCode;
        let totalFaqQuestions: number = 9;
        let minimumAmountParamIndex: number = 7;
        let emailParamIndex: number = 8;
        let trainingContentIndex: number = 0;

        for (let i: number = 0; i < totalFaqQuestions; i++) {
            this.FAQ[i] = new FAQ();
            if (i == trainingContentIndex) {
                if (this.hasTrainingContent(publisherCountryCode)) {
                    this.FAQ[i].question = faqQuestion + (i) + countryCode + "_" + faqNewbie;
                    this.FAQ[i].answer = faqAnswer + (i) + countryCode + "_" + faqNewbie;
                    this.FAQ[i].answerWithInnerHtml = this.localizationService.localize(this.FAQ[i].answer);
                }
            } else {
                this.FAQ[i].question = faqQuestion + (i) + countryCode;
                this.FAQ[i].answer = faqAnswer + (i) + countryCode;
                if (i == minimumAmountParamIndex) {
                    this.FAQ[i].answer = faqAnswer + (i) + countryCode + "_" + publisherCountryCode;
                    this.FAQ[i].parameter = this.faqDetails.minimumAmount;
                } else if (i == emailParamIndex) {
                    this.FAQ[i].answer = faqAnswer + (i) + countryCode + "_" + publisherCountryCode;
                    this.FAQ[i].parameter = this.faqDetails.supportTeamEmailAddress;
                }
            }

        }
    }

    /**
     * Made public for testing.
     */
    getEnvironmentCountryCode(): string {
        return env.countryCode;
    }

    hasTrainingContent(publisherCountryCode: string){
        return publisherCountryCode == countryCodes.malaysia || publisherCountryCode == countryCodes.singapore;
    }
}
