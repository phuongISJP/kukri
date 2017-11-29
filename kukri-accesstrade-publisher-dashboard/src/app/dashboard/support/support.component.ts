import { Component } from '@angular/core';

import {
    SupportService,
    LocalizationService
} from '../../shared/services';
import { SupportInquiry, emailSendingStatus } from '../../shared/models';
import { env } from '../../../environments/environment';

@Component( {
    templateUrl: 'support.component.html',    
    providers: [SupportService]
})

export class SupportComponent {

    support: SupportInquiry = new SupportInquiry();
    emailSendingStatus: emailSendingStatus = new emailSendingStatus();

    constructor(
        private supportService: SupportService,
        private localizationService: LocalizationService
       ) {
    }
    
    onSubmit () {
        this.emailSendingStatus.isLoading = true;

        this.supportService.sendSupportEmail(this.support).subscribe(
            (status: boolean) => {
                if(status){
                    this.emailSendingStatus.isLoading = false;
                    this.emailSendingStatus.isApplied = true;
                }else{
                    this.emailSendingStatus.isLoading = false;
                    this.emailSendingStatus.isFailed = true;
                }
            },
            error => {
                this.emailSendingStatus.isLoading = false;
                this.emailSendingStatus.isFailed = true;
            }
        );
    }

}
