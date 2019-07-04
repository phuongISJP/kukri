import { Component } from '@angular/core';
import {
    EmailTemplateType
} from '../../../shared/constants';
import { LocalizationService, EmailTemplateService } from "../../../shared/services";

@Component( {
    templateUrl: 'details.component.html'
})

export class DetailsComponent {

    selectedCountryCode: string;
    selectedOnboardingType: EmailTemplateType;
    isDeliveryEnabled: boolean;
    subject: string;
    body: string;

    isDeliveryUpdateFailed: boolean = false;
    deliveryUpdateMessage: string = '';

    constructor( protected localizationService: LocalizationService,
            protected emailTemplateService: EmailTemplateService ) { }

    updateDelivery( event: any ) {
        this.isDeliveryUpdateFailed = false;
        this.emailTemplateService.updateEmailTemplateDeliveryBy(
            this.selectedCountryCode, this.selectedOnboardingType, event.target.checked )
                .subscribe( () => {
                    const onboardingTypeName = this.localizationService.localize( this.selectedOnboardingType.toString() );
                    const deliveryState = event.target.checked ? 'enabled' : 'disabled';
                    this.deliveryUpdateMessage = `${onboardingTypeName} email delivery is ${deliveryState}.`;
                },
                error => {
                    this.isDeliveryUpdateFailed = true;
                });
    }
}