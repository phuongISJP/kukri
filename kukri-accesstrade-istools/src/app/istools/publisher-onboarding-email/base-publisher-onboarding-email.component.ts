import {
    ChildSpecificEditorClassName,
    EditorCoreCSSFileUrl,
    EmailTemplateDetailPageURL,
    EmailType,
    ParentsSpecificEditorClassNames,
    Permissions,
    EditorSnowThemeCSSFileUrl
} from '../../shared/constants';
import {
    CountryService,
    EmailTemplateService,
    PermissionService
} from "../../shared/services";
import { Router } from "@angular/router";

export class BasePublisherOnboardingEmailComponent {

    errorAlertSwitch: boolean = false;
    successAlertSwitch: boolean = false;
    isDetailsPage: boolean = false;
    selectedCountryCode: string;
    selectedOnboardingType: number;
    isDeliveryEnabled: boolean;
    isPermittedToEdit: boolean = false;
    subject: string;

    body: string;
    successMessage: string = '';
    errorMessage: string = '';
    isLoading: boolean;

    constructor( protected countryService: CountryService, protected emailTemplateService: EmailTemplateService, protected permissionService: PermissionService, protected router: Router ) {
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
        this.isLoading = true;
        this.successMessage = '';
        this.errorMessage = '';

        if ( this.selectedCountryCode) {
            this.getEmailTemplateBy();
        } else {
            this.countryService.getStaffCountryCode()
                .subscribe( staffCountryCode => {
                    this.selectedCountryCode = staffCountryCode;
                    this.getEmailTemplateBy();
                },
                error => {
                    this.isLoading = false;
                });
        }
    }

    getEmailTemplateBy() {
        this.emailTemplateService.getEmailTemplateBy( this.selectedCountryCode, EmailType[this.selectedOnboardingType.toString()] )
            .subscribe( emailTemplate => {
                this.isDeliveryEnabled = emailTemplate.deliveryEnabled;
                this.subject = emailTemplate.subject;
                this.body = this.stripEditorElement(emailTemplate.body);
                this.isLoading = false;
            },
            error => {
                this.setErrorMessage('Failed to show the email. Please try again.');
            });
    }

    setErrorMessage( message: string ) {
        this.errorMessage = message;
        this.errorAlertSwitch = !this.errorAlertSwitch;
        this.isLoading = false;
    }

    setSuccessMessage( message: string ) {
        this.successMessage = message;
        this.successAlertSwitch = !this.successAlertSwitch;
        this.isLoading = false;
    }

    redirectToDetailPage() {
        this.redirectTo( EmailTemplateDetailPageURL );
    }

    redirectTo( url: string ) {
        this.router.navigate( [url]);
    }

    convertDOMToString( htmlElement: HTMLElement ): string {
        let htmlWrapper: HTMLElement = document.createElement( 'div' );
        htmlWrapper.appendChild( htmlElement );
        htmlWrapper.appendChild( this.generateCssTagBy( EditorCoreCSSFileUrl ) );
        htmlWrapper.appendChild( this.generateCssTagBy( EditorSnowThemeCSSFileUrl ) );
        return htmlWrapper.innerHTML;
    }

    generateCssTagBy( cssUrl: string ): HTMLElement {
        let styleTag: HTMLElement = document.createElement( 'link' );
        styleTag.setAttribute( 'rel', 'stylesheet' );
        styleTag.setAttribute( 'href', cssUrl );
        return styleTag;
    }

    generateDivTagBy( className: string ): HTMLElement {
        let divTag: HTMLElement = document.createElement( 'div' );
        divTag.setAttribute( 'class', className );
        return divTag;
    }

    stripEditorElement( html: string ): string {
        let htmlParser = new DOMParser();
        let htmlElement = htmlParser.parseFromString( html, 'text/html' );
        let specificElement: HTMLCollection = htmlElement.getElementsByClassName( ChildSpecificEditorClassName );
        return specificElement && specificElement.item( 0 ) ? specificElement.item( 0 ).innerHTML : html;
    };

    wrapBodyByEditorElement( html: string ): string {
        let childSpecificTag: HTMLElement = this.generateDivTagBy( ChildSpecificEditorClassName );
        childSpecificTag.innerHTML = html;

        let parentSpecificTag: HTMLElement = this.generateDivTagBy( ParentsSpecificEditorClassNames );
        parentSpecificTag.setAttribute( 'style', 'border-width: 0' );
        parentSpecificTag.appendChild( childSpecificTag );
        return this.convertDOMToString( parentSpecificTag );
    }
}