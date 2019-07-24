import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";
import {
    EmailType,
    MaxBodyLength,
    MaxSubjectLength,
} from "../../../shared/constants";
import {
    CountryService,
    EmailTemplateService,
    PermissionService
} from "../../../shared/services/";

@Component( {
    templateUrl: 'edit.component.html'
} )

export class EditComponent extends BasePublisherOnboardingEmailComponent {

    maxSubjectLength: number = MaxSubjectLength;
    maxBodyLength: number = MaxBodyLength;
    isBodyInnerTextRequired: boolean = false;
    isSubjectLengthInvalid: boolean = false;
    isBodyLengthInvalid: boolean = false;

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService, protected router: Router,
                 protected route: ActivatedRoute ) {
        super( countryService, emailTemplateService, permissionService, router, route );
    }

    submitEmailTemplate() {
        this.emailTemplateService.submitEmailTemplateBy( this.subject, this.wrapBodyByEditorElement( this.body ), this.selectedCountryCode, EmailType[ this.selectedOnboardingType.toString() ] ).subscribe(
            result => {
                this.redirectToDetailPage();
            },
            error => {
                this.setErrorMessage( 'Failed to update the email. Please try again.' )
            } )
    }

    ngDoCheck() {
        this.validateBodyInnerText();
        this.validateSubjectLength();
        this.validateBodyLength();
    }

    validateBodyInnerText() {
        const bodyInner: string = document.querySelector( '.ql-editor' ) ? document.querySelector( '.ql-editor' ).textContent : '';
        this.isBodyInnerTextRequired = !bodyInner || bodyInner.trim().length == 0;
    }

    validateSubjectLength() {
        this.isSubjectLengthInvalid = this.subject && this.subject.length > this.maxSubjectLength;
    }

    validateBodyLength() {
        this.isBodyLengthInvalid = this.body && this.body.length > this.maxBodyLength;
    }
}