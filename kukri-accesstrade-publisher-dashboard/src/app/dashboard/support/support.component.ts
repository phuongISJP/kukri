import { Component } from '@angular/core';

import {
    SupportService,
    LocalizationService
} from '../../shared/services';
import { SupportInquiry, emailSendingStatus, PopupConfiguration, defaultPopupSettings } from '../../shared/models';
import { env } from '../../../environments/environment';

@Component( {
    templateUrl: 'support.component.html',    
    providers: [SupportService]
})

export class SupportComponent {

    support: SupportInquiry = new SupportInquiry();
    emailSendingStatus: emailSendingStatus = new emailSendingStatus();
    popupConfiguration: PopupConfiguration;
    isShowPopupAllow: boolean = false;

    constructor(
        private supportService: SupportService,
        private localizationService: LocalizationService
       ) {
    }
    
    ngOnInit() {
        this.emailSendingStatus.isLoading = true;
        this.popupConfiguration = new PopupConfiguration();
        this.emailSendingStatus.isLoading = false;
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
                this.setPopupConfiguration();
            },
            error => {
                this.emailSendingStatus.isLoading = false;
                this.emailSendingStatus.isFailed = true;
                this.setPopupConfiguration();
            }
        );
    }

    setPopupConfiguration () {
        this.isShowPopupAllow = true;
        this.popupConfiguration.title = defaultPopupSettings.title;
        this.popupConfiguration.actionConfirmationButtonName = defaultPopupSettings.confirmation;
        let popupMessage: string = "Email Success";
        if(this.emailSendingStatus.isFailed){
            popupMessage = "Email Failed";
        }
        this.popupConfiguration.message = popupMessage;
    }

    closePopup () {
        this.support.inquiry = "";
        this.support.message = "";
        this.isShowPopupAllow = false;
    }

}
