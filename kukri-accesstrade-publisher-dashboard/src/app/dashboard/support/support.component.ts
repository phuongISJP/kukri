import { Component } from '@angular/core';

import {
    EmailService,
    LocalizationService
} from '../../shared/services';
import { SupportInquiry } from '../../shared/models';
import { env } from '../../../environments/environment';

@Component( {
    templateUrl: 'support.component.html',    
    providers: [EmailService]
})

export class SupportComponent {

    support: SupportInquiry = new SupportInquiry();
    isLoading: boolean = false;
    isApplied: boolean = false;
    isFailed: boolean = false;

    constructor(
        private localizationService: LocalizationService,
        private emailService: EmailService
       ) {
    }
    
    onSubmit () {
        this.isLoading = true;
        this.support.recipient = env.supportTeamEmailAddress;
        this.support.bodyTemplateFileName = 'supportInquiryEmail.ftl';
        this.support.locale = env.countryCode;

        this.emailService.sendSupportEmail(this.support).subscribe(
            (status: boolean) => {
                if(status){
                    this.isLoading = false;
                    this.isApplied = true;
                }else{
                    this.isLoading = false;
                    this.isFailed = true;
                }
            },
            error => {
                this.isLoading = false;
                this.isFailed = true;
            }
        );
        
    }

}
