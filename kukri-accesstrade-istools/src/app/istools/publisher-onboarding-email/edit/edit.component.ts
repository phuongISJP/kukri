import { Component } from '@angular/core';
import {
    PublisherOnboardingEmailType,
} from '../../../shared/constants';

@Component( {
    templateUrl: 'edit.component.html'
})

export class EditComponent {

    selectedOnboardingType: PublisherOnboardingEmailType;
    subject: string;
    htmlBody: string;
    constructor() { }

    ngOnInit() { }
}