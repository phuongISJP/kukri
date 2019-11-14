import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomValidators } from 'ng2-validation';

@Component( {
    templateUrl: 'explore-with-us.component.html'
} )

export class ExploreWithUsComponent {

    constructor( private route: ActivatedRoute,
            private router: Router) { }

    tryOut() {
        this.router.navigate( [ '/dashboard' ] );
    }
}