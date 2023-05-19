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
import { BaseOnboardingEmailComponent } from "./base-onboarding-email.component";
import { DetailsComponent } from "./details/details.component";
import { ActivatedRoute } from '@angular/router'

@Component( {
    templateUrl: './onboarding-email.component.html'
} )
export class OnboardingEmailComponent {
    emailType = EmailType;
    emailTypes = EmailTypes;
    selectedCountryCode: string;
    selectedOnboardingType: number;
    types;
    componentRef: BaseOnboardingEmailComponent;
    userType: string;

    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    countries: Country[] = [];

    isDetailsPage: boolean = true;
    isLoading: boolean;
    isFailed: boolean = false;

    constructor( protected countryService: CountryService,
        protected emailTemplateService: EmailTemplateService,
        protected permissionService: PermissionService,
        private route: ActivatedRoute ) {
    }

    ngOnInit() {
        this.permissionService.hasPermission( this.isPublisher() ? Permissions.publisherOnboardingEmailShow : Permissions.influencerOnboardingEmailShow ).subscribe(
                hasPermission => {
                    if ( hasPermission ) {
                        console.log("OnboardingEmailComponent check setSelectedOnboardingType before-> ", this.selectedOnboardingType);
                        this.setSelectedOnboardingType();
                        console.log("OnboardingEmailComponent check setSelectedOnboardingType after-> ", this.selectedOnboardingType);
                        this.setTypes();
                        this.getPermittedCountries();
                    }
                }
            );
    }

    setUserType() {
        this.userType = this.route.snapshot.paramMap.get('userType');
    }

    isPublisher(): boolean {
        return this.userType == "publisher";
    }

    setSelectedOnboardingType() {
        this.selectedOnboardingType = this.isPublisher() ? EmailType.PUBLISHER_ONBOARDING_WELCOME : EmailType.INFLUENCER_ONBOARDING_WELCOME;
    }

    setTypes() {
        this.types = Object.keys( this.emailType ).filter( data => data.indexOf(this.userType.toUpperCase()) >= 0).slice();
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
        this.setUserType();
        this.componentRef.userType = this.userType;
        this.componentRef.isPublisher = this.isPublisher();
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
            ( this.componentRef && this.componentRef.parentErrorMessage ? this.componentRef.parentErrorMessage : '' );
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
        console.log("OnboardingEmailComponent check getSelectedOnboardingType -> ", this.selectedOnboardingType);
        return this.selectedOnboardingType;
    }

    get getErrorAlertSwitch() {
        return this.componentRef && this.componentRef.parentErrorAlertSwitch;
    }

    get getPermission() {
        console.log("getPermission => ", this.componentRef.hasPermission);
        return this.componentRef.hasPermission;
    }
}
