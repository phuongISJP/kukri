import { ActivatedRoute, Router } from "@angular/router";
import {
    childSpecificEditorClassName,
    EmailFormat,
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

export class BasePublisherOnboardingEmailComponent {

    errorAlertSwitch: boolean = false;
    successAlertSwitch: boolean = false;
    parentErrorAlertSwitch: boolean = false;
    isDetailsPage: boolean = false;
    selectedCountryCode: string;
    selectedOnboardingType: number;
    isDeliveryEnabled: boolean;
    isPermittedToEdit: boolean = false;
    emailFormat: string;
    emailFormatType = EmailFormat;
    subject: string;
    sanitizedHtml: any;

    body: string;
    successMessage: string = '';
    errorMessage: string = '';
    parentErrorMessage: string = '';
    isLoading: boolean;

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService,
                 protected router: Router,
                 protected route: ActivatedRoute,
                 protected sanitizeHtmlPipe: SanitizeHtmlPipe) {

    }

    ngOnInit() {
        this.permissionService.hasPermission( Permissions.publisherOnboardingEmailEdit ).subscribe(
            hasPermission => {
                this.isPermittedToEdit = hasPermission;
                this.setContents();
            },
            error => {
                if ( this.isDetailsPage ) {
                    this.setContents();
                } else {
                    this.redirectToDetailPage();
                }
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
                    this.sanitizedHtml = this.sanitizeHtmlPipe.transform(this.body);
                    this.emailFormat = emailTemplate.emailFormat;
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

}