import { Component } from '@angular/core';

import { AuthService } from '../shared/services';
import { Router } from '@angular/router';

/**
*   This class represents the lazy loaded DashboardComponent.
*/

@Component({
    selector: 'body',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent {
    isNavExpanded: true;
    
    constructor(private authService:AuthService, private router:Router) {
        this.isNavExpanded = true;
    }
    
    signOut() {
        this.authService.signOut();
        this.router.navigate( ['/sign-in'] );
    }
}
