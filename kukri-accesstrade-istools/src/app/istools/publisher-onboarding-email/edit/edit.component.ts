import { Component } from '@angular/core';
import { EmailType } from '../../../shared/constants';

@Component( {
    templateUrl: 'edit.component.html'
})

export class EditComponent {

    selectedOnboardingType: EmailType;
    subject: string;
    htmlBody: string;
    constructor() { }

    ngOnInit() { }
}