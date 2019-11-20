import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component( {
    templateUrl: 'join-us.component.html'
} )

export class JoinUsComponent {

    constructor( private route: ActivatedRoute,
            private router: Router) { }

    getStarted() {
        this.router.navigate( [ '/dashboard/welcome-messages/explore-with-us' ] );
    }
}