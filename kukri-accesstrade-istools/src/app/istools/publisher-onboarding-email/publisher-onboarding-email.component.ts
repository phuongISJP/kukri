import { Component } from '@angular/core';
import {
    PublisherOnboardingEmailType
} from '../../shared/constants';
import { DetailsComponent } from './details/details.component';

@Component( {
    templateUrl: './publisher-onboarding-email.component.html'
})
export class PublisherOnboardingEmailComponent {
    countryCode: string = 'ID';
    publisherOnboardingEmailType = PublisherOnboardingEmailType;
    selectedOnboardingType: PublisherOnboardingEmailType = PublisherOnboardingEmailType.Welcome;
    isDetailsPage: boolean = true;
    isFailed: boolean = false;
    types;
    lastOnboardingType;
    componentRef;

    constructor() {
    }

    ngOnInit() {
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
        // find data from mongodb
        this.componentRef.selectedOnboardingType = this.selectedOnboardingType;
        this.componentRef.subject = `subject ${this.countryCode} - ${this.selectedOnboardingType}`;
        this.componentRef.htmlBody = `<p>${this.selectedOnboardingType}</p>`;
    }
}
