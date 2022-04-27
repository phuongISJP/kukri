import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs/internal/observable/forkJoin';
import { siteStatus } from 'src/app/shared/constants';
import { OnboardingQuestionProgresses } from 'src/app/shared/constants/onboarding-question-progress';
import { Site } from 'src/app/shared/models';
import { PublisherAccountService } from 'src/app/shared/services/account-settings';
import { SiteService } from 'src/app/shared/services/site';

@Component({
  selector: 'app-onboarding-question',
  templateUrl: './onboarding-question.component.html',
  styleUrls: ['./onboarding-question.component.css']
})
export class OnboardingQuestionComponent implements OnInit {
  isLoading: boolean;
  private componentRef;

  constructor(private siteService: SiteService,
    private router: Router,
    private publisherAccountService: PublisherAccountService,) {
  }

  ngOnInit() {
    this.checkOnboardingQuestionProgress();
  }

  checkOnboardingQuestionProgress() {
    this.isLoading = true;
    forkJoin([
      this.siteService.listSites(),
      this.publisherAccountService.getOnboardingQuestionProgress()
    ]).subscribe(
      ([sites, onboardingQuestionProgress]) => {
        switch (onboardingQuestionProgress) {
          case OnboardingQuestionProgresses.SOCIAL_MEDIA_ACCOUNT: {
            if (sites.length >= 1) {
              const approvedSite: Site = sites.find(site => site.status == siteStatus.approved);
              this.router.navigate(['/dashboard/account/social-media-accounts/edit', approvedSite.id]);
            } else {
              this.router.navigate(['/dashboard/onboarding-question/first-question']);
            }
            break;
          }
          case OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE: {
            this.router.navigate(['/dashboard/onboarding-question/second-question']);
            break;
          }
          case OnboardingQuestionProgresses.CONTACT_INFO: {
            this.router.navigate(['/dashboard/onboarding-question/third-question']);
            break;
          }
          default: {
            this.router.navigate(['/dashboard']);
            break;
          }
        }
        this.isLoading = false;
      });
  }

  private get titlePage() {
    return this.componentRef && this.componentRef.titlePage;
  }

  onActivate(componentRef) {
    this.componentRef = componentRef;
  }
}
