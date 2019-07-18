import { Component } from '@angular/core';
import {
    EmailType,
    EmailTypes,
    Permissions
} from '../../shared/constants';

import { env } from "../../../environments/environment";
import { CountryService, PermissionService } from "../../shared/services/common";
import { EmailTemplateService } from "../../shared/services";
import { Country } from '../../shared/models';
import { isNumber } from "util";
import { BasePublisherOnboardingEmailComponent } from "./base-publisher-onboarding-email.component";
import { DetailsComponent } from "./details/details.component";

@Component( {
    templateUrl: './publisher-onboarding-email.component.html'
} )
export class PublisherOnboardingEmailComponent {
    emailType = EmailType;
    emailTypes = EmailTypes;
    selectedCountryCode: string;
    selectedOnboardingType: number = EmailType.PUBLISHER_ONBOARDING_WELCOME;
    types;
    componentRef: BasePublisherOnboardingEmailComponent;

    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    countries: Country[] = [];

    isDetailsPage: boolean = true;
    isLoading: boolean;
    isFailed: boolean = false;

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
                }
            }
        );
    }

    setTypes() {
        const keys = Object.keys( this.emailType );
        this.types = keys.slice( keys.length / 2 );
    }

    selectCountryTab( countryCode: string ) {
        this.componentRef.selectedCountryCode = countryCode;
        this.componentRef.setContents();
    }

    selectType( selectedOnboardingType: EmailType ) {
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

    get errorMessage() {
        return this.isFailed ? 'Failed to show the email. Please try again.' :
            ( this.componentRef && this.componentRef.errorMessage ? this.componentRef.errorMessage : '' );
    }

    get successMessage() {
        return this.componentRef && this.componentRef.successMessage;
    }

    get getSelectedCountryCode() {
        if ( this.componentRef && this.componentRef.selectedCountryCode ) {
            this.selectedCountryCode = this.componentRef.selectedCountryCode;
        } else {
            this.componentRef.selectedCountryCode = this.selectedCountryCode;
        }

        return this.selectedCountryCode
    }

    get getSelectedOnboardingType() {
        if ( this.componentRef && isNumber( this.componentRef.selectedOnboardingType ) ) {
            this.selectedOnboardingType = this.componentRef.selectedOnboardingType;
        } else {
            this.componentRef.selectedOnboardingType = this.selectedOnboardingType;
        }

        return this.selectedOnboardingType;
    }

    get getErrorAlertSwitch() {
        return this.componentRef && this.componentRef.errorAlertSwitch;
    }

    get getSuccessAlertSwitch() {
        return this.componentRef && this.componentRef.successAlertSwitch;
    }
}
