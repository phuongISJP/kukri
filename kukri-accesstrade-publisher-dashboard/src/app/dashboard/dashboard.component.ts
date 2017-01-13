import { Component } from '@angular/core';

/**
*   This class represents the lazy loaded DashboardComponent.
*/

@Component({
    selector: 'body',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent {
    isNavExpanded: true;
    
    constructor() {
        this.isNavExpanded = true;
    }
}
