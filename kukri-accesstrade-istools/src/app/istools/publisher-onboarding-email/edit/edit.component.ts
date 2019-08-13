import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";
import {
    editorCoreCSSFileUrl,
    editorSnowThemeCSSFileUrl,
    childSpecificEditorClassName,
    parentSpecificEditorClassNames,
    EmailType,
    maxBodyLength as MAX_BODY_LENGTH,
    maxSubjectLength as MAX_SUBJECT_LENGTH,
} from "../../../shared/constants";
import {
    CountryService,
    EmailTemplateService,
    PermissionService,
    ExternalFileReaderService
} from "../../../shared/services/";
import { EmailTemplateError } from "../../../shared/models";
import { forkJoin } from "rxjs/observable/forkJoin";
@Component( {
    templateUrl: 'edit.component.html'
} )

export class EditComponent extends BasePublisherOnboardingEmailComponent {

    maxSubjectLength: number = MAX_SUBJECT_LENGTH;
    maxBodyLength: number = MAX_BODY_LENGTH;
    emailTemplateError: any = EmailTemplateError;

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute,
                 private externalFileReaderService: ExternalFileReaderService ) {
        super( countryService, emailTemplateService, permissionService, router, route );
    }

    submitEmailTemplate() {
        this.isLoading = true;
        forkJoin([this.externalFileReaderService.read(editorCoreCSSFileUrl), this.externalFileReaderService.read(editorSnowThemeCSSFileUrl)])
            .subscribe(
                (responseData: any[]) => {
                    const coreStyle = responseData[0];
                    const snowThemesStyle = responseData[1];
                    this.emailTemplateService.submitEmailTemplateBy(this.subject, this.wrapBodyByEditorElement(coreStyle, snowThemesStyle, this.body, this.subject), this.selectedCountryCode, EmailType[this.selectedOnboardingType.toString()]).subscribe(
                        result => {
                            this.isLoading = false;
                            this.redirectToDetailPage();
                        },
                        error => {
                            this.setErrorMessage('Failed to update the email. Please try again.')
                        }
                    )
                },
                error => {
                    this.setErrorMessage('Failed to read external stylesheets.')
                }
            )
    }

    wrapBodyByEditorElement( coreStyle: string, snowThemesStyle: string, html: string, title: string ): string {
        return `<html>
            <head>
                <meta charset="utf-8">
                <title>${title}</title>
                <style>${coreStyle}</style>
                <style>${snowThemesStyle}</style>
            </head>
            <body>
                <div class="${parentSpecificEditorClassNames}" style="border-width: 0">
                  <div class="${childSpecificEditorClassName}">${html}</div>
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
}