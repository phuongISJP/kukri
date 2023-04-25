import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { BaseOnboardingEmailComponent } from "../base-onboarding-email.component";
import {
    childSpecificEditorClassName,
    editorCoreCSSFileUrl,
    editorSnowThemeCSSFileUrl,
    EmailType,
    maxBodyLength as MAX_BODY_LENGTH,
    maxSubjectLength as MAX_SUBJECT_LENGTH,
    parentSpecificEditorClassNames,
    Permissions
} from "../../../shared/constants";
import {
    CountryService,
    EmailTemplateService,
    ExternalFileReaderService,
    PermissionService
} from "../../../shared/services";
import { EmailTemplateError, PopupConfiguration } from "../../../shared/models";
import { Observable, forkJoin } from "rxjs";
import { SanitizeHtmlPipe } from "../../../shared/pipes";

@Component( {
    templateUrl: 'edit.component.html'
} )

export class EditComponent extends BaseOnboardingEmailComponent {
    maxSubjectLength: number = MAX_SUBJECT_LENGTH;
    maxBodyLength: number = MAX_BODY_LENGTH;
    emailTemplateError: any = EmailTemplateError;
    confirmationPopupAllowed: boolean;
    formatChangePopupConfiguration: PopupConfiguration = new PopupConfiguration();
    valueHolder: string =  '';
    readonly noPermissionMessage: string = "You do not have permission.";

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute,
                 protected sanitizeHtmlPipe: SanitizeHtmlPipe,
                 private externalFileReaderService: ExternalFileReaderService ) {
        super( countryService, emailTemplateService, permissionService, router, route, sanitizeHtmlPipe );
        this.initializeFormatChangePopupConfiguration();
    }

    ngOnInit() {
        this.permissionService.hasPermission( this.isPublisher ? Permissions.publisherOnboardingEmailEdit : Permissions.influencerOnboardingEmailEdit ).subscribe(
            hasPermission => {
                if (hasPermission) {
                    this.isPermittedToEdit = hasPermission;

                    this.setContents();
                } else {
                    this.isLoading = false;
                }
            },
            error => {
                    this.redirectToDetailPage();
            }
        );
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
        this.sanitizedHtml = this.sanitizeHtmlPipe.transform( this.body );
        this.valueHolder = this.format == this.emailTemplateFormat.richText ? this.format : '';
        this.validateBodyInnerText();
        this.validateSubjectLength();
        this.validateBodyLength();
        this.setIframeHeight();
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
        this.confirmationPopupAllowed = false;
        if ( isConfirmed ) {
            this.valueHolder = this.emailTemplateFormat.richText;
            this.format = this.emailTemplateFormat.richText;
        } else {
            this.valueHolder = '';
            this.format = this.emailTemplateFormat.html;
        }
    }

    showFormatChangedConfirmationPopup(): void {
        this.confirmationPopupAllowed = true;
    }

    initializeFormatChangePopupConfiguration(): void {
        this.formatChangePopupConfiguration = new PopupConfiguration();
        this.formatChangePopupConfiguration.title = "Confirmation";
        this.formatChangePopupConfiguration.message = `Part or all of the styles will be lost if the format is changed from "HTML" to "Rich Text". <p>Do you want to continue?</p>`;
        this.formatChangePopupConfiguration.actionConfirmationButtonName = "Yes";
        this.formatChangePopupConfiguration.actionCancellationButtonName = "No";
        this.formatChangePopupConfiguration.actionConfirmationButtonClass = 'text-center-xs buttons-xs w30-xs';
        this.formatChangePopupConfiguration.isActionConfirmationButtonLeft = false;
    }
}