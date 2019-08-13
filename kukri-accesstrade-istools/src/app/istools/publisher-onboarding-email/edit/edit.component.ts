import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";
import {
    editorCoreCSSFileUrl as EDITOR_CORE_CSS_FILE_URL,
    editorSnowThemeCSSFileUrl as EDITOR_SNOW_THEME_CSS_FILE_URL,
    EmailType,
    maxBodyLength as MAX_BODY_LENGTH,
    maxSubjectLength as MAX_SUBJECT_LENGTH,
} from "../../../shared/constants";
import {
    CountryService,
    EmailTemplateService,
    PermissionService,
    ExternalStyleSheetService
} from "../../../shared/services/";
import { EmailTemplateError } from "../../../shared/models";
@Component( {
    templateUrl: 'edit.component.html'
} )

export class EditComponent extends BasePublisherOnboardingEmailComponent {

    maxSubjectLength: number = MAX_SUBJECT_LENGTH;
    maxBodyLength: number = MAX_BODY_LENGTH;
    editorCoreCSSFileUrl: string = EDITOR_CORE_CSS_FILE_URL;
    editorSnowThemeCSSFileUrl: string = EDITOR_SNOW_THEME_CSS_FILE_URL;
    emailTemplateError: any = EmailTemplateError;
    coreStyle: string = "";
    snowThemesStyle: string = "";


    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected externalStyleSheetService: ExternalStyleSheetService,
                 protected permissionService: PermissionService, protected router: Router,
                 protected route: ActivatedRoute ) {
        super( countryService, emailTemplateService, permissionService, router, route );
        this.readStyleSheet('http://localhost:3000/quill.core.css', (content: string) => {
            this.coreStyle = content;
        });
        this.readStyleSheet('http://localhost:3000/quill.snow.css', (content: string) => {
            this.snowThemesStyle = content;
        });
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
        return `<html>
        <head>
            <meta charset="utf-8">
            <title>${title}</title>
                <style>
                ${this.coreStyle}
                </style>
                <style>
                ${this.snowThemesStyle}
                </style>
        </head>
            <body>
                <div class="ql-container ql-snow" style="border-width: 0">
                  <div class="ql-editor">${html}</div>
                </div>
            </body>
        </html>`;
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

    private readStyleSheet(path, handleResponse: (content: string) => void) {
        this.externalStyleSheetService.read(path).subscribe(
            (result: string) => {
                handleResponse(result);
            },
            error => {
                this.setErrorMessage('Failed to read external stylesheets.')
            }
        )
    }
}