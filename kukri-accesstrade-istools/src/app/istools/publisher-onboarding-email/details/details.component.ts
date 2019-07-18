import { Component } from '@angular/core';
import { Router } from "@angular/router";
import { EmailType, EmailTypes } from '../../../shared/constants';
import { CountryService, EmailTemplateService, PermissionService } from "../../../shared/services";
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";

@Component( {
    templateUrl: 'details.component.html',
    styleUrls: [
        '../../../../../node_modules/quill/dist/quill.core.css',
        '../../../../../node_modules/quill/dist/quill.snow.css',
        '../../../../../node_modules/quill/dist/quill.bubble.css'
    ]
})

export class DetailsComponent extends BasePublisherOnboardingEmailComponent {

    isDetailsPage: boolean = true;
    constructor( protected countryService: CountryService,
            protected emailTemplateService: EmailTemplateService,
            protected permissionService: PermissionService, protected router: Router ) {
        super( countryService, emailTemplateService, permissionService, router );
    }

    updateDelivery( event: any ) {
        this.isLoading = true;
        this.successMessage = '';
        this.errorMessage = '';
        const isDeliveryChecked = event.target.checked;
        this.emailTemplateService.updateEmailTemplateDeliveryBy(
            this.selectedCountryCode, EmailType[this.selectedOnboardingType.toString()], isDeliveryChecked )
                .subscribe( () => {
                    this.createSuccessMessage( isDeliveryChecked );
                    this.isLoading = false;
                },
                error => {
                    this.setErrorMessage('Failed to update delivery settings. Please try again.');
                });
    }

    createSuccessMessage( isDeliveryChecked ) {
        const typeName = EmailTypes[this.selectedOnboardingType];
        const deliveryState = isDeliveryChecked ? 'enabled' : 'disabled';
        this.successMessage = `${typeName} email delivery is ${deliveryState}.`;
        this.successAlertSwitch = !this.successAlertSwitch;
    }
}