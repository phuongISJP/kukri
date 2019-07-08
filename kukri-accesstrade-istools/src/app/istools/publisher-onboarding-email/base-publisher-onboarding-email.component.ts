import { CountryService, EmailTemplateService } from "../../shared/services";
import {
    EmailTemplateType
} from '../../shared/constants';

export class BasePublisherOnboardingEmailComponent {

    selectedCountryCode: string;
    selectedOnboardingType: EmailTemplateType = EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME;
    isDeliveryEnabled: boolean;
    subject: string;
    body: string;

    successMessage: string = '';
    failedMessage: string = '';

    isLoading: boolean;

    constructor( protected countryService: CountryService,
            protected emailTemplateService: EmailTemplateService) { }

    setContents() {
        this.isLoading = true;
        this.successMessage = '';
        this.failedMessage = '';

        if ( this.selectedCountryCode ) {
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
        this.emailTemplateService.getEmailTemplateBy( this.selectedCountryCode, EmailTemplateType[this.selectedOnboardingType.toString()] )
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