import { Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { EmailType, EmailTypes } from '../../../shared/constants';
import { CountryService, EmailTemplateService, PermissionService } from "../../../shared/services";
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";

@Component( {
    templateUrl: 'details.component.html',
    styleUrls: [
        '../../../../../node_modules/quill/dist/quill.core.css',
        '../../../../../node_modules/quill/dist/quill.snow.css'
    ],
    encapsulation: ViewEncapsulation.None
})

export class DetailsComponent extends BasePublisherOnboardingEmailComponent {

    isDetailsPage: boolean = true;

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService, protected router: Router,
                 protected route: ActivatedRoute ) {
        super( countryService, emailTemplateService, permissionService, router, route );
    }

    updateDelivery( event: any ) {
        this.isLoading = true;
        this.successMessage = '';
        this.errorMessage = '';
        const isDeliveryChecked = event.target.checked;
        this.emailTemplateService.updateEmailTemplateDeliveryBy(
            this.selectedCountryCode, EmailType[ this.selectedOnboardingType.toString() ], isDeliveryChecked )
                .subscribe( () => {
                    this.createSuccessMessage( isDeliveryChecked );
                },
                error => {
                    this.setErrorMessage( 'Failed to update delivery settings. Please try again.' );
                } );
    }

    createSuccessMessage( isDeliveryChecked ) {
        const typeName = EmailTypes[ this.selectedOnboardingType ];
        const deliveryState = isDeliveryChecked ? 'enabled' : 'disabled';
        this.setSuccessMessage( `${typeName} email delivery is ${deliveryState}.` )
    }
}