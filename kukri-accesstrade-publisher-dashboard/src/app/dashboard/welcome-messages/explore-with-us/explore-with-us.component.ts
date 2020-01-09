import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PublisherAccountService } from '../../../shared/services';
import { onboardingStatus } from "../../../shared/constants";

@Component( {
    templateUrl: 'explore-with-us.component.html'
} )

export class ExploreWithUsComponent {
    isLoading: boolean;
    isFailed: boolean;

    constructor( private publisherAccountService: PublisherAccountService,
            private router: Router) { }

    tryOut() {
        this.isFailed = false;
        this.isLoading = true;
        this.publisherAccountService.updateOnboardingStatus( onboardingStatus.getAffiliateLink ).subscribe(
            () => {
                this.isLoading = false;
                this.router.navigate( ['/dashboard'] );
            },
            error => {
                this.isFailed = true;
                this.isLoading = false;
            }
        );
    }
}