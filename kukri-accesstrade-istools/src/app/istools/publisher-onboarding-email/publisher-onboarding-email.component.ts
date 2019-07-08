import { Component } from '@angular/core';
import {
    defaultPopupActionsButtonName,
    defaultPopupOptions,
    EmailTemplateType,
    EmailTemplateTypes,
    Permissions
} from '../../shared/constants';
import { DetailsComponent } from './details/details.component';

import { env } from "../../../environments/environment";
import { forkJoin } from "rxjs/observable/forkJoin";
import { CountryService, PermissionService } from "../../shared/services/common";
import { EmailTemplateService } from "../../shared/services";
import { Country, EmailTemplate, PopupConfiguration } from '../../shared/models';

@Component( {
    templateUrl: './publisher-onboarding-email.component.html'
})
export class PublisherOnboardingEmailComponent {
    emailTemplateType = EmailTemplateType;
    emailTemplateTypes = EmailTemplateTypes;
    selectedOnboardingType: EmailTemplateType = EmailTemplateType.PUBLISHER_ONBOARDING_WELCOME;
    types;
    componentRef;

    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    countries: Country[] = [];

    isDetailsPage: boolean = true;
    isLoading: boolean;
    isFailed: boolean = false;

    popupConfiguration = new PopupConfiguration();
    isVisible = false;

    constructor( protected countryService: CountryService,
        protected emailTemplateService: EmailTemplateService,
        protected permissionService: PermissionService ) {
    }

    ngOnInit() {
        this.permissionService.hasPermission( Permissions.publisherOnboardingEmailShow ).subscribe(
                hasPermission => {
                    if ( hasPermission ) {
                        this.setTypes();
                        this.getPermittedCountries();
                    } else {
                        this.showErrorMessagePopup();
                    }
                }
            );
    }

    setTypes() {
        var keys = Object.keys( this.emailTemplateType );
        this.types = keys.slice( keys.length / 2 );
    }

    selectCountryTab( countryCode: string ) {
        this.componentRef.selectedCountryCode = countryCode;
        this.componentRef.setContents();
    }

    selectType( selectedOnboardingType: EmailTemplateType ) {
        this.selectedOnboardingType = selectedOnboardingType;
        this.componentRef.selectedOnboardingType = selectedOnboardingType;
        this.componentRef.setContents();
    }

    onActivate( componentRef ) {
        this.componentRef = componentRef;
        this.isDetailsPage = this.componentRef instanceof DetailsComponent;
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

    get errorMessage() {
        return this.isFailed ? 'Failed to show the email.' :
            ( this.componentRef && this.componentRef.failedMessage ? this.componentRef.failedMessage : '' );
    }

    get successMessage() {
        return this.componentRef && this.componentRef.successMessage;
    }

    get countryCode() {
        return this.componentRef && this.componentRef.selectedCountryCode;
    }
}
