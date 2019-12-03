import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PublisherAccountService } from '../../../shared/services';
import { onboardingStatus } from "../../../shared/constants";

@Component( {
    templateUrl: 'join-us.component.html'
} )

export class JoinUsComponent {

    constructor( private publisherAccountService: PublisherAccountService,
            private router: Router) { }

    getStarted() {
        this.publisherAccountService.updateOnboardingStatus( onboardingStatus.exploreWithUs ).subscribe(
            ( isOnboardingStatusUpdated ) => {
                if ( isOnboardingStatusUpdated ) {
                    this.router.navigate( ['/dashboard/welcome-messages/explore-with-us'] );
                }
            }
        );
    }
}