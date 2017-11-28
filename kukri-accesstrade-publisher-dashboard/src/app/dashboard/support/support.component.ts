import { Component } from '@angular/core';

import {
    EmailService,
    LocalizationService
} from '../../shared/services';
import { SupportInquiry } from '../../shared/models';
import { env } from '../../../environments/environment';
import { start } from 'repl';

@Component( {
    templateUrl: 'support.component.html',    
    providers: [EmailService]
})

export class SupportComponent {

    support: SupportInquiry = new SupportInquiry();
    isLoading: boolean = false;
    isApplied: boolean = false;
    isFailed: boolean = false;
    responseMessage: string;

    constructor(
        private localizationService: LocalizationService,
        private emailService: EmailService
       ) {
    }
    
    onSubmit () {
        this.isLoading = true;
        this.support.recipient = 'gregory1983@gmail.com';//env.supportTeamEmailAddress;

        this.emailService.sendSupportEmail(this.support).subscribe(
            (status: boolean) => {
                if(status){
                    this.isLoading = false;
                    this.isApplied = true;
                    this.responseMessage = 'Email Success';
                }else{
                    this.isLoading = false;
                    this.isFailed = true;
                    this.responseMessage = 'Email Failed';
                }
            },
            error => {
                this.isLoading = false;
                this.isFailed = true;
                this.responseMessage = 'Email Failed';
            }
        );
        
    }

}
