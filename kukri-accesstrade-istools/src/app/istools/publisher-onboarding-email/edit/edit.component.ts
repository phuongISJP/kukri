import { Component } from '@angular/core';
import {
    EmailTemplateType,
} from '../../../shared/constants';

@Component( {
    templateUrl: 'edit.component.html'
})

export class EditComponent {

    selectedOnboardingType: EmailTemplateType;
    subject: string;
    htmlBody: string;
    constructor() { }

    ngOnInit() { }
}