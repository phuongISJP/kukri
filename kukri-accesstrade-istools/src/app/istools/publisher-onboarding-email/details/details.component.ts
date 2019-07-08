import { Component } from '@angular/core';
import {
    EmailTemplateType,
    EmailTemplateTypes,
    Permissions
} from '../../../shared/constants';
import { CountryService, EmailTemplateService, PermissionService } from "../../../shared/services";
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";

@Component( {
    templateUrl: 'details.component.html'
})

export class DetailsComponent extends BasePublisherOnboardingEmailComponent {

    isPermittedToEdit: boolean = false;

    constructor( protected countryService: CountryService,
            protected emailTemplateService: EmailTemplateService,
            protected permissionService: PermissionService ) {
        super( countryService, emailTemplateService);
        this.permissionService.hasPermission( Permissions.publisherOnboardingEmailEdit ).subscribe(
                hasPermission => {
                    this.isPermittedToEdit = hasPermission;
                }
            );
    }

    ngOnInit() {
        this.setContents();
    }

    updateDelivery( event: any ) {
        this.isLoading = true;
        this.successMessage = '';
        this.failedMessage = '';
        const isDeliveryChecked = event.target.checked;
        this.emailTemplateService.updateEmailTemplateDeliveryBy(
            this.selectedCountryCode, EmailTemplateType[this.selectedOnboardingType.toString()], isDeliveryChecked )
                .subscribe( () => {
                    this.createSuccessMessage( isDeliveryChecked );
                    this.isLoading = false;
                },
                error => {
                    this.failedMessage = 'Failed to update delivery settings.';
                    this.isLoading = false;
                });
    }

    createSuccessMessage( isDeliveryChecked ) {
        const typeName = EmailTemplateTypes[this.selectedOnboardingType];
        const deliveryState = isDeliveryChecked ? 'enabled' : 'disabled';
        this.successMessage = `${typeName} email delivery is ${deliveryState}.`;
    }
}