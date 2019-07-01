import { Component } from '@angular/core';
import {
    PublisherOnboardingEmailType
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
    selectedOnboardingType: PublisherOnboardingEmailType = PublisherOnboardingEmailType.Welcome;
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
        this.getCountries();
        this.setTypes();
    }

    setTypes() {
        var keys = Object.keys( this.publisherOnboardingEmailType );
        this.types = keys.slice( keys.length / 2 );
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
        this.componentRef.isDeliveryUpdated = false;
        this.componentRef.selectedOnboardingType = this.types[this.selectedOnboardingType];

        this.countryService.getStaffCountryCode()
            .subscribe( countryCode => {
                this.countryCode = this.countryCode ? this.countryCode : countryCode;
                this.getPublisherOnboardingEmailBy();
                this.isLoading = false;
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
                this.componentRef.isDelivery = publisherOnboardingEmail.isDelivery;
                this.componentRef.subject = publisherOnboardingEmail.subject;
                this.componentRef.htmlBody = publisherOnboardingEmail.htmlBody;
            },
            error => {
                this.isFailed = true;
            });
    }

    getCountries(): void {
        this.isLoading = true;
        this.isFailed = false;
        const countriesIndex: number = 0;
        const isAllCountryDataAccessPermittedIndex: number = 1;
        forkJoin( [this.countryService.getCountries(),
                   this.permissionService.isAllCountryDataAccessPermitted()] ).subscribe(
            ( responseData: any[] ) => {
                this.countries = responseData[countriesIndex];
                if ( !responseData[isAllCountryDataAccessPermittedIndex] ) {
                    this.countries.forEach( country => {
                        if ( country.code == this.countryCode ) {
                            this.countries = [country];
                        }
                    });
                }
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

    private get isDeliveryUpdated() {
        return this.isDetailsPage && this.componentRef && this.componentRef.isDeliveryUpdated;
    }

    private get isDelivery() {
        return this.isDetailsPage && this.componentRef && this.componentRef.isDelivery;
    }
}
