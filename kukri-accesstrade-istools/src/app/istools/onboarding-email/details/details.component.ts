import { Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { EmailType, EmailTypes, Permissions } from '../../../shared/constants';
import { CountryService, EmailTemplateService, PermissionService } from "../../../shared/services";
import { BaseOnboardingEmailComponent } from "../base-onboarding-email.component";
import { SanitizeHtmlPipe } from "../../../shared/pipes/common/sanitize-html.pipe";
import { HttpResponse } from '@angular/common/http';

@Component( {
    templateUrl: 'details.component.html',
    styleUrls: [
        '../../../../../node_modules/quill/dist/quill.core.css',
        '../../../../../node_modules/quill/dist/quill.snow.css'
    ],
    encapsulation: ViewEncapsulation.None
})

export class DetailsComponent extends BaseOnboardingEmailComponent {

    isDetailsPage: boolean = true;
    isPermittedToShow: boolean = false;
    readonly noPermissionMessage: string = "You do not have permission.";

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute,
                protected sanitizeHtmlPipe: SanitizeHtmlPipe) {
        super( countryService, emailTemplateService, permissionService, router, route, sanitizeHtmlPipe );
    }

    ngOnInit() {
        this.permissionService.hasPermission( this.isPublisher ? Permissions.publisherOnboardingEmailShow : Permissions.influencerOnboardingEmailShow ).subscribe(
                hasPermission => {
                    if ( hasPermission ) {
                        this.isPermittedToShow = hasPermission;
                    }
                }
            );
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

    sendTestingMail() {
        this.isLoading = true;
        this.emailTemplateService.sendTestingEmail(
            this.selectedCountryCode, EmailType[ this.selectedOnboardingType.toString() ])
                .subscribe( ( response: HttpResponse<any> ) => {
                    const emailAddress = response.body.emailAddress;
                    this.setSuccessMessage( `A testing email has been sent to ${emailAddress} successfully.` );
                },
                error => {
                    this.setErrorMessage( 'Failed to send the testing email.' );
                });
    }
}