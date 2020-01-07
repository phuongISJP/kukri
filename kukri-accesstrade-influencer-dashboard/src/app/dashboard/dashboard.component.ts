import { Component } from '@angular/core';
import { BaseComponent } from '../shared/components';
import { localStorageName } from '../shared/constants';

@Component( {
    selector: 'app-dashboard',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends BaseComponent {
    constructor() {
        super();
        //for testing
        localStorage.setItem( localStorageName.accountId, 'accountId' );
        localStorage.setItem( localStorageName.userUid, 'userUid' );
        localStorage.setItem( localStorageName.secretKey, 'secretKey' );
    }
}
