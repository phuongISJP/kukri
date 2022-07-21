import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BaseComponent } from '../shared/components';
import { localStorageName, OnboardingQuestionProgresses, siteStatus } from '../shared/constants';
import { Site } from '../shared/models/account-settings/site.model';
import { PublisherAccountService } from '../shared/services/account-settings/publisher-account.service';
import { SiteService } from '../shared/services/site/site.service';

@Component({
    selector: 'app-dashboard',
    templateUrl: 'dashboard.component.html'
})

export class DashboardComponent extends BaseComponent implements OnInit {
    isCurrentSiteLoaded: boolean = false;
    constructor(private siteService: SiteService,
        private publisherAccountService: PublisherAccountService,
        private router: Router) {
        super();
    }

    ngOnInit() {
        this.checkOnboardingQuestionProgress()
    }

    checkOnboardingQuestionProgress() {
        this.showLoader();
        forkJoin( [
            this.siteService.listSites(),
            this.publisherAccountService.getOnboardingQuestionProgress()
        ] ).subscribe(
            ( [sites, onboardingQuestionProgress] ) => {
                const approvedSite: Site = sites.find( site => site.status == siteStatus.approved );
                this.isCurrentSiteLoaded = true;
                if ( localStorage.getItem( localStorageName.isSingleSignOn ) != '' ) {
                    onboardingQuestionProgress = OnboardingQuestionProgresses.FINISH;
                } else {
                    this.saveSingleSignOn();
                }
                switch ( onboardingQuestionProgress ) {
                    case OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT: {
                        if ( approvedSite ) {
                            this.router.navigate( ['/dashboard/onboarding-question/first-question/edit-account', approvedSite.id] );
                        } else {
                            this.router.navigate( ['/dashboard/onboarding-question/first-question/add-account'] );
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
                        this.setCurrentSite(approvedSite);
                        break;
                    }
                }
                this.hideLoader();
            } );
    }

    setCurrentSite(approvedSite: Site) {
        this.siteService.setCurrentSiteId(approvedSite ? approvedSite.id : null);
    }

    saveSingleSignOn() {
        localStorage.setItem( localStorageName.isSingleSignOn, '' );
    }
}