import { Component } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { BasePublisherOnboardingEmailComponent } from "../base-publisher-onboarding-email.component";
import {
    childSpecificEditorClassName,
    editorCoreCSSFileUrl,
    editorSnowThemeCSSFileUrl,
    EmailType,
    maxBodyLength as MAX_BODY_LENGTH,
    maxSubjectLength as MAX_SUBJECT_LENGTH,
    parentSpecificEditorClassNames,
} from "../../../shared/constants";
import {
    CountryService,
    EmailTemplateService,
    ExternalFileReaderService,
    PermissionService
} from "../../../shared/services/";
import { EmailTemplateError, PopupConfiguration } from "../../../shared/models";
import { forkJoin } from "rxjs/observable/forkJoin";
import { SanitizeHtmlPipe } from "../../../shared/pipes";

@Component( {
    templateUrl: 'edit.component.html'
} )

export class EditComponent extends BasePublisherOnboardingEmailComponent {

    maxSubjectLength: number = MAX_SUBJECT_LENGTH;
    maxBodyLength: number = MAX_BODY_LENGTH;
    emailTemplateError: any = EmailTemplateError;
    isApplicationConfirmationPopupAllowed: boolean;
    applicationConfirmationPopupConfiguration: PopupConfiguration = new PopupConfiguration();
    valueHolder: string =  'holder';

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute,
                 protected sanitizeHtmlPipe: SanitizeHtmlPipe,
                 private externalFileReaderService: ExternalFileReaderService ) {
        super( countryService, emailTemplateService, permissionService, router, route, sanitizeHtmlPipe );
    }

    submitEmailTemplate() {
        this.isLoading = true;
        if ( this.format == this.emailTemplateFormat.html ) {
            this.submitEmailTemplateForHtml();
        } else {
            this.submitEmailTemplateForRichText();
        }
    }

    submitEmailTemplateForRichText() {
        forkJoin( [this.externalFileReaderService.read( editorCoreCSSFileUrl ), this.externalFileReaderService.read( editorSnowThemeCSSFileUrl )] )
            .subscribe(
            ( responseData: any[] ) => {
                const coreStyle = responseData[0];
                const snowThemesStyle = responseData[1];
                this.emailTemplateService.submitEmailTemplateBy( this.subject, this.wrapBodyByRichTextEditorElement( coreStyle, snowThemesStyle, this.body, this.subject ), this.selectedCountryCode, EmailType[this.selectedOnboardingType.toString()], this.format ).subscribe(
                    result => {
                        this.isLoading = false;
                        this.redirectToDetailPage();
                    },
                    error => {
                        this.setErrorMessage( 'Failed to update the email. Please try again.' )
                    }
                )
            },
            error => {
                this.setErrorMessage( 'Failed to read external stylesheets.' )
            }
            )
    }

    submitEmailTemplateForHtml() {
        this.emailTemplateService.submitEmailTemplateBy( this.subject, this.body, this.selectedCountryCode, EmailType[this.selectedOnboardingType.toString()], this.format ).subscribe(
            result => {
                this.isLoading = false;
                this.redirectToDetailPage();
            },
            error => {
                this.setErrorMessage( 'Failed to update the email. Please try again.' )
            }
        )
    }

    wrapBodyByRichTextEditorElement( coreStyle: string, snowThemesStyle: string, html: string, title: string ): string {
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
        this.sanitizedHtml = this.sanitizeHtmlPipe.transform(this.body);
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

    handleConfirmationToSwitchToRichText( isConfirmed: boolean ): void {
        this.isApplicationConfirmationPopupAllowed = false;
        if ( isConfirmed ) {
            this.valueHolder = this.emailTemplateFormat.richText;
            this.format = this.emailTemplateFormat.richText;
        } else {
            this.valueHolder = 'holder';
            this.format = this.emailTemplateFormat.html;
        }
    }

    showConfirmOnChangeEmailFormat(): void {
        this.setApplicationConfirmationPopupConfiguration();
        this.isApplicationConfirmationPopupAllowed = true;
    }

    private setApplicationConfirmationPopupConfiguration(): void {
        this.applicationConfirmationPopupConfiguration = new PopupConfiguration();
        this.applicationConfirmationPopupConfiguration.title = "Confirmation";
        this.applicationConfirmationPopupConfiguration.message = `Part or all of the styles will be lost if the format is changed from "HTML" to "Rich Text". <p>Do you want to continue?</p>`;
        this.applicationConfirmationPopupConfiguration.actionConfirmationButtonName = "Yes";
        this.applicationConfirmationPopupConfiguration.actionCancellationButtonName = "No";
        this.applicationConfirmationPopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs w30-xs';
    }
}