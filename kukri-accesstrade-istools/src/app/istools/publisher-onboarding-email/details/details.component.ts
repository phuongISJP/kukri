import { Component } from '@angular/core';
import {
    PublisherOnboardingEmailType,
} from '../../../shared/constants';
import { PublisherOnboardingEmailService } from "../../../shared/services";

@Component( {
    templateUrl: 'details.component.html'
})

export class DetailsComponent {

    selectedCountryCode: string;
    selectedOnboardingType: PublisherOnboardingEmailType;
    isDelivery: boolean;
    subject: string;
    htmlBody: string;

    isDeliveryUpdateFailed: boolean = false;
    isDeliveryUpdated: boolean = false;

    constructor( protected publisherOnboardingEmailService: PublisherOnboardingEmailService ) { }

    updateDelivery( event: any ) {
        this.isDeliveryUpdateFailed = false;
        this.isDeliveryUpdated = false;
        this.publisherOnboardingEmailService.updateOnboardingEmailDeliveryBy(
            this.selectedCountryCode, this.selectedOnboardingType, event.target.checked )
                .subscribe( isDeliveryUpdated => {
                    this.isDeliveryUpdated = isDeliveryUpdated;
                },
                error => {
                    this.isDeliveryUpdateFailed = true;
                });
    }
}