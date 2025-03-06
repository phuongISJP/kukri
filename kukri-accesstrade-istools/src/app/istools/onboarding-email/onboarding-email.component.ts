import { Component, OnInit } from '@angular/core';
import {
    Country,
    CountryService,
    EmailTemplateService,
    EmailType,
    EmailTypes,
    Permissions,
    PermissionService
} from '../../shared';

import { env } from '../../../environments/environment';
import { BaseOnboardingEmailComponent } from './base-onboarding-email.component';
import { DetailsComponent } from './details/details.component';
import { ActivatedRoute } from '@angular/router';


@Component( {
    templateUrl: './onboarding-email.component.html'
} )
export class OnboardingEmailComponent implements OnInit {

    constructor( protected countryService: CountryService,
                 protected emailTemplateService: EmailTemplateService,
                 protected permissionService: PermissionService,
                 private route: ActivatedRoute ) {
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

        return this.selectedCountryCode;
    }

    get getSelectedOnboardingType() {
        if (this.componentRef) {
            const selectedType = Number(this.componentRef.selectedOnboardingType);
            if (!isNaN(selectedType)) {
                this.selectedOnboardingType = selectedType;
            } else {
                this.componentRef.selectedOnboardingType = this.selectedOnboardingType;
            }
        }
        return this.selectedOnboardingType;
    }

    get getErrorAlertSwitch() {
        return this.componentRef && this.componentRef.parentErrorAlertSwitch;
    }

    get getPermission() {
        return this.componentRef.hasPermission;
    }
    emailType = EmailType;
    emailTypes = EmailTypes;
    selectedCountryCode: string;
    selectedOnboardingType: number;
    types: string[];
    componentRef: BaseOnboardingEmailComponent;
    userType: string;

    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    countries: Country[] = [];

    isDetailsPage = true;
    isLoading: boolean;
    isFailed = false;

    protected readonly Number = Number;

    ngOnInit() {
        this.permissionService.hasPermission( this.isPublisher() ? Permissions.publisherOnboardingEmailShow : Permissions.influencerOnboardingEmailShow ).subscribe(
                hasPermission => {
                    if ( hasPermission ) {
                        this.setSelectedOnboardingType();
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
        return this.userType === 'publisher';
    }

    setSelectedOnboardingType() {
        this.selectedOnboardingType = this.isPublisher() ? EmailType.PUBLISHER_ONBOARDING_WELCOME : EmailType.INFLUENCER_ONBOARDING_WELCOME;
    }

    setTypes() {
        if (typeof this.userType === 'string' && this.userType.trim() !== '') {
            this.types = Object.keys(this.emailType)
                .filter(data => data.indexOf(this.userType.toUpperCase()) >= 0)
                .slice();
        } else {
            this.types = [];
        }
    }

    selectCountryTab( countryCode: string ) {
        this.componentRef.selectedCountryCode = countryCode;
        this.componentRef.setContents();
    }

    selectType( selectedOnboardingType: EmailType ) {
        this.componentRef.selectedOnboardingType = selectedOnboardingType;
        this.componentRef.setContents();
    }

    onActivate( componentRef: BaseOnboardingEmailComponent ) {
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
}
