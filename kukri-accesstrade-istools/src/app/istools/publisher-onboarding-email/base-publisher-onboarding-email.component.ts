import { EmailType, Permissions } from '../../shared/constants';
import {
    CountryService, EmailTemplateService,
    PermissionService
} from "../../shared/services";

export class BasePublisherOnboardingEmailComponent {

    selectedCountryCode: string;
    selectedOnboardingType: number;
    isDeliveryEnabled: boolean;
    isPermittedToEdit: boolean = false;
    subject: string;

    body: string;
    successMessage: string = '';
    failedMessage: string = '';
    isLoading: boolean;

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService, protected permissionService: PermissionService ) {
        this.permissionService.hasPermission( Permissions.publisherOnboardingEmailEdit ).subscribe(
            hasPermission => {
                this.isPermittedToEdit = hasPermission;
                this.setContents();
            }
        );
    }

    setContents() {
        this.isLoading = true;
        this.successMessage = '';
        this.failedMessage = '';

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
                this.body = emailTemplate.body;
                this.isLoading = false;
            },
            error => {
                this.failedMessage = 'Failed to show the email.';
                this.isLoading = false;
            });
    }
}