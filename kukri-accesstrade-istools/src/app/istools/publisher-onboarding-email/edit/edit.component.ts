import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";
import { EmailType, maxBodyLength, maxSubjectLength, } from "../../../shared/constants";
import {
    CountryService,
    EmailTemplateService,
    PermissionService
} from "../../../shared/services/";
import {
    editorCoreCSSFileUrl,
    editorSnowThemeCSSFileUrl
} from "../../../shared/constants/email-template/common";
import { EmailTemplateError } from "../../../shared/models";

@Component( {
    templateUrl: 'edit.component.html'
} )

export class EditComponent extends BasePublisherOnboardingEmailComponent {

    maxSubjectLength: number = maxSubjectLength;
    maxBodyLength: number = maxBodyLength;
    editorCoreCSSFileUrl: string = editorCoreCSSFileUrl;
    editorSnowThemeCSSFileUrl: string = editorSnowThemeCSSFileUrl;
    emailTemplateError: any = EmailTemplateError;


    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService, protected router: Router,
                 protected route: ActivatedRoute ) {
        super( countryService, emailTemplateService, permissionService, router, route );
    }

    submitEmailTemplate() {
        this.emailTemplateService.submitEmailTemplateBy( this.subject, this.wrapBodyByEditorElement( this.body, this.subject ), this.selectedCountryCode, EmailType[ this.selectedOnboardingType.toString() ] ).subscribe(
            result => {
                this.redirectToDetailPage();
            },
            error => {
                this.setErrorMessage( 'Failed to update the email. Please try again.' )
            }
        )
    }

    wrapBodyByEditorElement( html: string, title: string ): string {
        return `
        <html>
        <header>
            <meta charset="utf-8">
            <title>${title}</title>
        </header>
            <body>
                <div class="ql-container ql-snow" style="border-width: 0">
                  <div class="ql-editor">
                    ${html}
                  </div>
                </div>
            </body>
            <link rel="stylesheet" href="${this.editorCoreCSSFileUrl}">
            <link rel="stylesheet" href="${this.editorSnowThemeCSSFileUrl}">
        </html>
        `;
    }

    ngDoCheck() {
        this.validateBodyInnerText();
        this.validateSubjectLength();
        this.validateBodyLength();
    }

    getBodyInnerText(): string {
        return document.querySelector( '.ql-editor' ) ? document.querySelector( '.ql-editor' ).textContent : '';
    }

    validateBodyInnerText() {
        const bodyInner: string = this.getBodyInnerText();
        this.emailTemplateError.bodyInner.required = !bodyInner || bodyInner.trim().length == 0;
    }

    validateSubjectLength() {
        this.emailTemplateError.subject.maxLength = this.subject && this.subject.length > this.maxSubjectLength;
    }

    validateBodyLength() {
        this.emailTemplateError.body.maxLength = this.body && this.body.length > this.maxBodyLength;
    }
}