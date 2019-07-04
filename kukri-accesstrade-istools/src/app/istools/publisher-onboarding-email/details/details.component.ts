import { Component } from '@angular/core';
import {
    EmailTemplateType
} from '../../../shared/constants';
import { LocalizationService, EmailTemplateService } from "../../../shared/services";

const localizationDeliveryUpdatedMessage: string = 'emailDeliveryUpdated';
const localizationDeliveryStateEnabled: string = 'enabled';
const localizationDeliveryStateDisabled: string = 'disabled';
const localizationTypeParameterName: string = 'type';
const localizationDeliveryStateParameterName: string = 'deliveryState';
const localizationDeliveryUpdatedFailedMessage: string = 'Failed to update delivery settings.';

@Component( {
    templateUrl: 'details.component.html'
})

export class DetailsComponent {

    selectedCountryCode: string;
    selectedOnboardingType: EmailTemplateType;
    isDeliveryEnabled: boolean;
    subject: string;
    body: string;

    successMessage: string = '';
    failedMessage: string = '';

    constructor( protected localizationService: LocalizationService,
            protected emailTemplateService: EmailTemplateService ) { }

    updateDelivery( event: any ) {
        this.successMessage = '';
        this.failedMessage = '';
        const isDeliveryChecked = event.target.checked;
        this.emailTemplateService.updateEmailTemplateDeliveryBy(
            this.selectedCountryCode, this.selectedOnboardingType, isDeliveryChecked )
                .subscribe( () => {
                    this.createSuccessMessage( isDeliveryChecked );
                },
                error => {
                    this.failedMessage = localizationDeliveryUpdatedFailedMessage;
                });
    }

    createSuccessMessage( isDeliveryChecked ) {
        const typeName = this.localizationService.localize( this.selectedOnboardingType.toString() );
        const deliveryState = this.localizationService.localize(
                isDeliveryChecked ? localizationDeliveryStateEnabled : localizationDeliveryStateDisabled );

        let messageParameter: { [key: string]: string } = {};
        messageParameter[localizationTypeParameterName] = typeName;
        messageParameter[localizationDeliveryStateParameterName] = deliveryState;

        this.localizationService.localizeWithParameters( localizationDeliveryUpdatedMessage, messageParameter ).subscribe(
            ( localizedString: string ) => {
                this.successMessage = localizedString;
            } );
    }
}