import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PublisherAccountService } from '../../../shared/services';
import { onboardingStatus } from "../../../shared/constants";

@Component( {
    templateUrl: 'explore-with-us.component.html'
} )

export class ExploreWithUsComponent {

    constructor( private publisherAccountService: PublisherAccountService,
            private router: Router) { }

    tryOut() {
        this.publisherAccountService.updateOnboardingStatus( onboardingStatus.getAffiliateLink ).subscribe(
            ( isOnboardingStatusUpdated ) => {
                if ( isOnboardingStatusUpdated ) {
                    this.router.navigate( ['/dashboard'] );
                }
            }
        );
    }
}