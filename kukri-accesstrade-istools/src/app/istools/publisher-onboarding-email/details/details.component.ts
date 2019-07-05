import { Component } from '@angular/core';
import {
    EmailTemplateType,
    EmailTemplateTypes,
    Permissions
} from '../../../shared/constants';
import { EmailTemplateService, PermissionService } from "../../../shared/services";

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

    isPermittedToEdit: boolean = false;

    constructor( protected emailTemplateService: EmailTemplateService,
            protected permissionService: PermissionService ) { 
        this.permissionService.hasPermission( Permissions.publisherOnboardingEmailEdit ).subscribe(
                hasPermission => {
                    this.isPermittedToEdit = hasPermission;
                }
            );
    }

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
                    this.failedMessage = 'Failed to update delivery settings.';
                });
    }

    createSuccessMessage( isDeliveryChecked ) {
        const typeName = EmailTemplateTypes[EmailTemplateType[this.selectedOnboardingType]];
        const deliveryState = isDeliveryChecked ? 'enabled' : 'disabled';
        this.successMessage = `${typeName} email delivery is ${deliveryState}.`;
    }
}