import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

/**
*	This class represents the AccountSettingsComponent.
*/

@Component( {
    templateUrl: 'account-settings.component.html'
})

export class AccountSettingsComponent {
    constructor(private translate: TranslateService){}
}