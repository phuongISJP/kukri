import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

@Component( {
    templateUrl: 'join-us.component.html'
} )

export class JoinUsComponent {

    constructor( private route: ActivatedRoute,
            private router: Router) { }

    getStarted() {
        this.router.navigate( [ '/sign-in/welcome-messages/explore-with-us' ] );
    }
}