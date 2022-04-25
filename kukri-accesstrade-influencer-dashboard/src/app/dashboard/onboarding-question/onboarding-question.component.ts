import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs/internal/observable/forkJoin';
import { OnboardingQuestionProgresses } from 'src/app/shared/constants';
import { PublisherAccountService } from 'src/app/shared/services/account-settings';
import { SiteService } from 'src/app/shared/services/site';

@Component({
  selector: 'app-onboarding-question',
  templateUrl: './onboarding-question.component.html',
  styleUrls: ['./onboarding-question.component.css']
})
export class OnboardingQuestionComponent implements OnInit {
  isLoading: boolean;
  isFailed: boolean;

  constructor(private siteService: SiteService,
    private router: Router,
    private publisherAccountService: PublisherAccountService,) {
  }

  ngOnInit() {
    this.checkOnboardingQuestionProgress();
  }

  checkOnboardingQuestionProgress() {
    forkJoin([
      this.siteService.listSites(),
      this.publisherAccountService.getOnboardingQuestionProgress()
    ]).subscribe(
      ([sites, onboardingQuestionProgress]) => {
        if (OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT === onboardingQuestionProgress) {
          if (sites.length === 0) {
            this.router.navigate(['/dashboard/onboarding-question/first-question']);
          } else {
            this.router.navigate(['/dashboard/account/social-media-accounts/add-account']);
          }
        }
        if (OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE === onboardingQuestionProgress) {
          this.router.navigate(['/dashboard/onboarding-question/second-question']);
        }
        if (OnboardingQuestionProgresses.CONTACT_INFO === onboardingQuestionProgress) {
          this.router.navigate(['/dashboard/onboarding-question/third-question']);
        }
        if (OnboardingQuestionProgresses.FINISH === onboardingQuestionProgress) {
          this.router.navigate(['/dashboard']);
        }
      });
  }
}
