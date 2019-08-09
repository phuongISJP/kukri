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
    PermissionService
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
                 protected permissionService: PermissionService, protected router: Router,
                 protected route: ActivatedRoute ) {
        super( countryService, emailTemplateService, permissionService, router, route );
        this.coreStyle = this.loadFile("http://www.insight.local/quill.core.css");
        this.snowThemesStyle = this.loadFile("http://www.insight.local/quill.snow.css");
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
        <header>
            <meta charset="utf-8">
            <title>${title}</title>
                <style>
                ${this.coreStyle}
                ${this.snowThemesStyle}
                </style>
        </header>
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

    loadFile(filePath) {
        let content = null;
        const xmlHttp = new XMLHttpRequest();
        xmlHttp.open("GET", filePath, false);
        xmlHttp.send();
        if (xmlHttp.status==200) {
            content = xmlHttp.responseText;
        }
        return content;
    }

}