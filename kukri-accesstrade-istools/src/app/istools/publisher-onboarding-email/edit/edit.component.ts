import { Component } from '@angular/core';
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";
import {
    CountryService,
    EmailTemplateService,
    PermissionService
} from "../../../shared/services/";

@Component( {
    templateUrl: 'edit.component.html'
} )

export class EditComponent extends BasePublisherOnboardingEmailComponent {

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService ) {
        super( countryService, emailTemplateService, permissionService );
    }
}