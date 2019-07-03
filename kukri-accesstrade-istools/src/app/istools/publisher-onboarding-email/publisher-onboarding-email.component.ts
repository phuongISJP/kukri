import { Component } from '@angular/core';
import {
    PublisherOnboardingEmailType,
    PublisherOnboardingEmailTypeNames
} from '../../shared/constants';
import { DetailsComponent } from './details/details.component';

import { env } from "../../../environments/environment";
import { forkJoin } from "rxjs/observable/forkJoin";
import { CountryService, PermissionService } from "../../shared/services/common";
import { PublisherOnboardingEmailService } from "../../shared/services";
import { Country, PublisherOnboardingEmail } from '../../shared/models';

@Component( {
    templateUrl: './publisher-onboarding-email.component.html'
})
export class PublisherOnboardingEmailComponent {
    countryCode: string = '';
    publisherOnboardingEmailType = PublisherOnboardingEmailType;
    selectedOnboardingType: PublisherOnboardingEmailType = PublisherOnboardingEmailType.PUBLISHER_ONBOARDING_WELCOME;
    types;
    lastOnboardingType;
    componentRef;

    isCountrySelectionEnabled: boolean = env.isCountrySelectionEnabled;
    countries: Country[] = [];

    isDetailsPage: boolean = true;
    isLoading: boolean;
    isFailed: boolean = false;

    constructor( protected countryService: CountryService,
            protected permissionService: PermissionService,
            protected publisherOnboardingEmailService: PublisherOnboardingEmailService) {
    }

    ngOnInit() {
        this.getPermittedCountries();
        this.setTypes();
    }

    setTypes() {
        this.types = PublisherOnboardingEmailTypeNames;
        this.lastOnboardingType = this.types[this.types.length - 1];
    }

    selectCountryTab( countryCode: string ) {
        this.countryCode = countryCode;
        this.setContents();
    }

    selectType( selectedOnboardingType: PublisherOnboardingEmailType ) {
        this.selectedOnboardingType = selectedOnboardingType;
        this.setContents();
    }

    onActivate( componentRef ) {
        this.componentRef = componentRef;
        this.isDetailsPage = this.componentRef instanceof DetailsComponent;
        this.setContents();
    }

    setContents() {
        this.isLoading = true;
        this.isFailed = false;
        this.componentRef.isDeliveryUpdateFailed = false;
        this.componentRef.deliveryUpdateMessage = '';
        this.componentRef.selectedOnboardingType = this.types[this.selectedOnboardingType];

        this.countryService.getStaffCountryCode()
            .subscribe( countryCode => {
                this.countryCode = this.countryCode ? this.countryCode : countryCode;
                this.getPublisherOnboardingEmailBy();
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            });
    }

    getPublisherOnboardingEmailBy() {
        this.publisherOnboardingEmailService.getPublisherOnboardingEmailBy(
                this.countryCode, this.componentRef.selectedOnboardingType )
            .subscribe( publisherOnboardingEmail => {
                this.componentRef.selectedCountryCode = this.countryCode;
                this.componentRef.isDeliveryEnabled = publisherOnboardingEmail.deliveryEnabled;
                this.componentRef.subject = publisherOnboardingEmail.subject;
                this.componentRef.body = publisherOnboardingEmail.body;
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

    private get isDeliveryUpdateFailed() {
        return this.isDetailsPage && this.componentRef && this.componentRef.isDeliveryUpdateFailed;
    }

    private get deliveryUpdateMessage() {
        return this.isDetailsPage && this.componentRef && this.componentRef.deliveryUpdateMessage;
    }
}
