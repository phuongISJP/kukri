import { Component } from '@angular/core';
import { TranslateService } from 'ng2-translate';

/**
*	This class represents the lazy loaded HomeComponent.
*/

@Component( {
    templateUrl: 'account-settings.component.html'
})

export class AccountSettingsComponent {
    constructor(private translate: TranslateService){}
}