import { Component } from '@angular/core';
import {
    defaultPopupActionsButtonName,
    defaultPopupOptions,
    EmailTemplateType,
    EmailTemplateTypeNames,
    Permissions
} from '../../shared/constants';
import { DetailsComponent } from './details/details.component';

import { env } from "../../../environments/environment";
import { forkJoin } from "rxjs/observable/forkJoin";
import { CountryService, PermissionService } from "../../shared/services/common";
import { EmailTemplateService } from "../../shared/services";
import { Country, EmailTemplate, PopupConfiguration } from '../../shared/models';

const localizationShowEmailFailedMessage: string = 'Failed to show the email.';

@Component( {
    templateUrl: './publisher-onboarding-email.component.html'
})
export class PublisherOnboardingEmailComponent {
    countryCode: string = '';
    emailTemplateType = EmailTemplateType;
    selectedOnboardingType: EmailTemplateType = EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME;
    types;
    lastOnboardingType;
    componentRef;

    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    countries: Country[] = [];

    isDetailsPage: boolean = true;
    isLoading: boolean;
    isFailed: boolean = false;

    popupConfiguration = new PopupConfiguration();
    isVisible = false;
    hasPermission = false;

    constructor( protected countryService: CountryService,
        protected emailTemplateService: EmailTemplateService,
        protected permissionService: PermissionService ) {
    }

    ngOnInit() {
        this.permissionService.hasPermission( Permissions.publisherOnboardingEmailShow ).subscribe(
                hasPermission => {
                    if ( hasPermission ) {
                        this.getPermittedCountries();
                        this.setTypes();
                        this.hasPermission = true;
                    } else {
                        this.showErrorMessagePopup();
                    }
                }
            );
    }

    setTypes() {
        this.types = EmailTemplateTypeNames;
        this.lastOnboardingType = this.types[this.types.length - 1];
    }

    selectCountryTab( countryCode: string ) {
        this.countryCode = countryCode;
        this.setContents();
    }

    selectType( selectedOnboardingType: EmailTemplateType ) {
        this.selectedOnboardingType = selectedOnboardingType;
        this.setContents();
    }

    onActivate( componentRef ) {
        if ( this.hasPermission ) {
            this.componentRef = componentRef;
            this.isDetailsPage = this.componentRef instanceof DetailsComponent;
            this.setContents();
        }
    }

    setContents() {
        this.isLoading = true;
        this.isFailed = false;
        this.componentRef.successMessage = '';
        this.componentRef.failedMessage = '';
        this.componentRef.selectedOnboardingType = this.types[this.selectedOnboardingType];

        if ( this.countryCode ) {
            this.getEmailTemplateBy();
        } else {
            this.countryService.getStaffCountryCode()
                .subscribe( staffCountryCode => {
                    this.countryCode = staffCountryCode;
                    this.getEmailTemplateBy();
                },
                error => {
                    this.isFailed = true;
                    this.isLoading = false;
                });
        }
    }

    getEmailTemplateBy() {
        this.emailTemplateService.getEmailTemplateBy(
                this.countryCode, this.componentRef.selectedOnboardingType )
            .subscribe( emailTemplate => {
                this.componentRef.selectedCountryCode = this.countryCode;
                this.componentRef.isDeliveryEnabled = emailTemplate.deliveryEnabled;
                this.componentRef.subject = emailTemplate.subject;
                this.componentRef.body = emailTemplate.body;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    getPermittedCountries(): void {
        this.isLoading = true;
        this.isFailed = false;
        this.countryService.getPermittedCountries().subscribe(
            ( countries ) => {
                this.countries = countries;
                this.isLoading = false;
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }

    showErrorMessagePopup() {
        this.popupConfiguration.title = defaultPopupOptions.authorizationFailedTitle;
        this.popupConfiguration.message = defaultPopupOptions.authorizationFailedMessage;
        this.popupConfiguration.actionConfirmationButtonName = defaultPopupActionsButtonName.confirmation;
        this.isVisible = true;
    }

    confirmPopup( isConfirmed: boolean ) {
        this.isVisible = false;
        this.closeBrowserWindow();
    }

    closeBrowserWindow() {
        window.close();
    }

    private get errorMessage() {
        return this.isFailed ? localizationShowEmailFailedMessage :
            ( this.isDetailsPage && this.componentRef && this.componentRef.failedMessage ? this.componentRef.failedMessage : '' );
    }

    private get successMessage() {
        return this.isDetailsPage && this.componentRef && this.componentRef.successMessage;
    }
}
