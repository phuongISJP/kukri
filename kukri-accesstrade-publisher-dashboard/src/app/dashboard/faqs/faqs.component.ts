import { Component } from '@angular/core';
import { Faqs } from '../../shared/models';
import {LocalizationService} from '../../shared/services/';

@Component( {
    templateUrl: 'faqs.component.html'
})

export class FaqsComponent {
    param: any = [];

    constructor(private localizationService: LocalizationService){
         let faqs: Faqs = new Faqs();
         
         this.param["faqs.faqQuestion1"] = faqs.faqQuestion1;
         this.param["faqs.faqAnswer1"] = faqs.faqAnswer1;
         this.param["faqs.faqAnswer2"] = faqs.faqAnswer2;
         this.param["faqs.faqAnswer3"] = faqs.faqAnswer3;
         this.param["faqs.faqQuestion4"] = faqs.faqQuestion4;
         this.param["faqs.faqAnswer7"] = faqs.faqAnswer7;
         this.param["faqs.faqAnswer8"] = faqs.faqAnswer8;
    }

}
