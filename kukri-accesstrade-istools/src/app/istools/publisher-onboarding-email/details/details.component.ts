import { Component } from '@angular/core';
import {
    PublisherOnboardingEmailType
} from '../../../shared/constants';
import { LocalizationService, PublisherOnboardingEmailService } from "../../../shared/services";

@Component( {
    templateUrl: 'details.component.html'
})

export class DetailsComponent {

    selectedCountryCode: string;
    selectedOnboardingType: PublisherOnboardingEmailType;
    isDeliveryEnabled: boolean;
    subject: string;
    body: string;

    isDeliveryUpdateFailed: boolean = false;
    deliveryUpdateMessage: string = '';

    constructor( protected localizationService: LocalizationService,
            protected publisherOnboardingEmailService: PublisherOnboardingEmailService ) { }

    updateDelivery( event: any ) {
        this.isDeliveryUpdateFailed = false;
        this.publisherOnboardingEmailService.updateOnboardingEmailDeliveryBy(
            this.selectedCountryCode, this.selectedOnboardingType, event.target.checked )
                .subscribe( () => {
                    const onboardingTypeName = this.localizationService.localize(this.selectedOnboardingType.toString());
                    const deliveryState = event.target.checked ? 'enabled' : 'disabled';
                    this.deliveryUpdateMessage = `${onboardingTypeName} email delivery is ${deliveryState}.`;
                },
                error => {
                    this.isDeliveryUpdateFailed = true;
                });
    }
}