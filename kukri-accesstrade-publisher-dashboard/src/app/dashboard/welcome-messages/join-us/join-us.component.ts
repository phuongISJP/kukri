import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PublisherAccountService } from '../../../shared/services';
import { onboardingStatus } from "../../../shared/constants";

@Component( {
    templateUrl: 'join-us.component.html'
} )

export class JoinUsComponent {
    isLoading: boolean;
    isFailed: boolean;

    constructor( private publisherAccountService: PublisherAccountService,
            private router: Router) { }

    getStarted() {
        this.isFailed = false;
        this.isLoading = true;
        this.publisherAccountService.updateOnboardingStatus( onboardingStatus.exploreWithUs ).subscribe(
            () => {
                this.isLoading = false;
                this.router.navigate( ['/dashboard/welcome-messages/explore-with-us'] );
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}