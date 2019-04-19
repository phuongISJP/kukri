import { Component } from '@angular/core';
import {
    PublisherOnboardingEmailType,
} from '../../../shared/constants';

@Component( {
    templateUrl: 'details.component.html'
})

export class DetailsComponent {

    selectedOnboardingType: PublisherOnboardingEmailType;
    isDelivery: boolean = true;
    subject: string;
    htmlBody: string;
    constructor() { }

    ngOnInit() { }
}