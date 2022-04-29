import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import {
    OnboardingQuestionProgresses,
    PublisherAccountService,
    Site,
    SiteService,
    siteStatus
} from '../shared';
import { BaseComponent } from '../shared/components';

@Component({
    selector: 'app-dashboard',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends BaseComponent implements OnInit {
    constructor(private siteService: SiteService,
        private router: Router,
        private publisherAccountService: PublisherAccountService) {
        super();
    }

    ngOnInit() {
        this.checkOnboardingQuestionProgress();
        this.setCurrentSite();
    }

    checkOnboardingQuestionProgress() {
        this.showLoader();
        forkJoin( [
            this.siteService.listSites(),
            this.publisherAccountService.getOnboardingQuestionProgress()
        ] ).subscribe(
            ( [sites, onboardingQuestionProgress] ) => {
                switch ( onboardingQuestionProgress ) {
                    case OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT: {
                        if ( sites.length >= 1 ) {
                            const approvedSite: Site = sites.find( site => site.status == siteStatus.approved );
                            this.router.navigate( ['/dashboard/account/social-media-accounts/edit', approvedSite.id] );
                        } else {
                            this.router.navigate( ['/dashboard/onboarding-question/first-question'] );
                        }
                        break;
                    }
                    case OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE: {
                        this.router.navigate( ['/dashboard/onboarding-question/second-question'] );
                        break;
                    }
                    case OnboardingQuestionProgresses.CONTACT_INFO: {
                        this.router.navigate( ['/dashboard/onboarding-question/third-question'] );
                        break;
                    }
                    default: {
                        this.router.navigate( ['/dashboard'] );
                        break;
                    }
                }
                this.hideLoader();
            } );
    }

    setCurrentSite() {
        this.siteService.listSites().subscribe(
            ( sites: Site[] ) => {
                const approvedSite = sites.find( site => site.status == siteStatus.approved );
                this.siteService.setCurrentSiteId( approvedSite ? approvedSite.id : null )
            }
        );
    }
}