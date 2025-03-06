import { ActivatedRoute, Router } from "@angular/router";
import {
    childSpecificEditorClassName,
    EmailTemplateFormat,
    EmailType,
    Permissions
} from '../../shared/constants';
import {
    CountryService,
    EmailTemplateService,
    PermissionService
} from "../../shared/services";
import { EmailTemplate } from "../../shared/models";
import { SanitizeHtmlPipe } from "../../shared/pipes";
import { parentSpecificEditorClassNames } from "../../shared/constants/email-template/common";
import { Directive } from "@angular/core";

@Directive()
export class BaseOnboardingEmailComponent {
    errorAlertSwitch: boolean = false;
    successAlertSwitch: boolean = false;
    parentErrorAlertSwitch: boolean = false;
    isDetailsPage: boolean = false;
    selectedCountryCode: string;
    selectedOnboardingType: number = 0;
    isDeliveryEnabled: boolean;
    isPermittedToEdit: boolean = false;
    format: string;
    emailTemplateFormat = EmailTemplateFormat;
    subject: string;
    sanitizedHtml: any;
    isPublisher: boolean = true;

    body: string;
    previewIframeHeight: number = 0;
    previewIframeHeightShouldBe: number = 500;
    successMessage: string = '';
    errorMessage: string = '';
    parentErrorMessage: string = '';
    isLoading: boolean;
    userType: string;

    hasPermission: boolean = false;
    readonly noPermissionMessage: string = "You do not have permission.";

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute,
                 protected sanitizeHtmlPipe: SanitizeHtmlPipe) {

    }

    ngOnInit() {
        this.isLoading = true;
        this.permissionService.hasPermission( this.getPermissionToCheck() ).subscribe(
            hasPermission => {
                if(hasPermission) {
                    this.setContents();
                }
                this.hasPermission = hasPermission;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
        );
    }

    getPermissionToCheck() : string {
        if ( this.isDetailsPage ) {
            this.getPermissionEdit();
            return this.isPublisher ? Permissions.publisherOnboardingEmailShow : Permissions.influencerOnboardingEmailShow;
        } else {
            return this.isPublisher ? Permissions.publisherOnboardingEmailEdit : Permissions.influencerOnboardingEmailEdit;
        }
    }

    getPermissionEdit() {
        this.permissionService.hasPermission( this.isPublisher ? Permissions.publisherOnboardingEmailEdit : Permissions.influencerOnboardingEmailEdit ).subscribe(
            hasPermission => {
                this.isPermittedToEdit = hasPermission;
                this.isLoading = false;
            },
            error => {
                this.isLoading = false;
            }
        );
    }

    setContents() {
        this.resetMessage();
        this.isLoading = true;

        if ( this.selectedCountryCode ) {
            this.getEmailTemplate();
        } else {
            this.countryService.getStaffCountryCode()
                .subscribe( staffCountryCode => {
                        this.selectedCountryCode = staffCountryCode;
                        this.getEmailTemplate();
                    },
                    error => {
                        this.isLoading = false;
                    }
                );
        }
    }

    getEmailTemplate() {
        this.emailTemplateService.getEmailTemplateBy( this.selectedCountryCode, EmailType[this.selectedOnboardingType.toString()] )
            .subscribe( ( emailTemplate: EmailTemplate ) => {
                    this.isDeliveryEnabled = emailTemplate.deliveryEnabled;
                    this.subject = emailTemplate.subject;
                    this.body = this.stripEditorElement( emailTemplate.body );
                    const styleSource: string = this.stripCssByQuillEditor( emailTemplate.body );
                    this.sanitizedHtml = this.sanitizeHtmlPipe.transform( this.combineCssAndHtml( styleSource ) );
                    this.format = emailTemplate.format;
                    this.setIframeHeight();
                    this.isLoading = false;
                },
                error => {
                    this.setParentErrorMessage( 'Failed to show the email. Please try again.' );
                }
            );
    }

    setErrorMessage( message: string ) {
        this.errorMessage = message;
        this.errorAlertSwitch = !this.errorAlertSwitch;
        this.isLoading = false;
    }

    setParentErrorMessage( message: string ) {
        this.parentErrorMessage = message;
        this.parentErrorAlertSwitch = !this.parentErrorAlertSwitch;
        this.isLoading = false;
    }

    setSuccessMessage( message: string ) {
        this.successMessage = message;
        this.successAlertSwitch = !this.successAlertSwitch;
        this.isLoading = false;
    }

    redirectToDetailPage() {
        this.router.navigate( [ '../details' ], { relativeTo: this.route } )
    }

    resetMessage() {
        this.successMessage = '';
        this.errorMessage = '';
        this.parentErrorMessage = '';
    }

    stripEditorElement( html: string ): string {
        const htmlElement = new DOMParser().parseFromString( html, 'text/html' );
        const specificElement: HTMLCollection = htmlElement.getElementsByClassName( childSpecificEditorClassName );
        return specificElement.item( 0 ) ? specificElement.item( 0 ).innerHTML : html;
    };

    stripCssByQuillEditor( html: string ): string {
        const htmlElement: Document = new DOMParser().parseFromString( html, 'text/html' );
        let quillEditorClassElement: HTMLCollectionOf<Element> = htmlElement.getElementsByClassName( parentSpecificEditorClassNames );
        let styleSource: string = '';
        if ( quillEditorClassElement.length > 0 ) {
            const styleElements = htmlElement.getElementsByTagName( 'style' );
            styleSource = Array.from( styleElements ).map( node => node.innerHTML ).join( "" );
        }

        return styleSource;
    }

    combineCssAndHtml( styleSource: string ) {
        if ( styleSource ) {
            return `<style>${styleSource}</style>
            <div class="${parentSpecificEditorClassNames}" style="border-width: 0">
              <div class="${childSpecificEditorClassName}">${this.body}</div>
            </div>`;
        } else {
            return this.body;
        }
    }

    setIframeHeight() {
        if ( this.body && this.body.trim().length > 0 ) {
            this.previewIframeHeight = this.previewIframeHeightShouldBe;
        } else {
            this.previewIframeHeight = 0;
        }
    }
}
