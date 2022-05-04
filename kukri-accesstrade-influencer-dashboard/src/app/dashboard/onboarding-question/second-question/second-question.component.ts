import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AffiliateMakertingKnowledgeLevel, BaseComponent, OnboardingQuestionProgresses, PublisherAccountService } from 'src/app/shared';
import { SocialNetwork } from 'src/app/shared/models/account-settings/social-network.model';

@Component({
  templateUrl: './second-question.component.html',
  styleUrls: ['./second-question.component.css']
})
export class SecondQuestionComponent extends BaseComponent implements OnInit {
  titlePage = 'Do you know "affiliate marketing"?';
  affiliateMarketingKnowledgeLevel = AffiliateMakertingKnowledgeLevel;
  socialNetwork = new SocialNetwork();
  constructor(private publisherAccountService: PublisherAccountService,
    private router: Router) {
    super();
    this.socialNetwork.affiliateMarketingKnowledgeLevel = this.affiliateMarketingKnowledgeLevel.BEGINNER;
  }

  ngOnInit() {
  }

  changeLevel(event: any) {
    this.socialNetwork.affiliateMarketingKnowledgeLevel = event.target.value;
  }

  submit() {
    this.showLoader();
    forkJoin([this.publisherAccountService.updateSocialNetwork(this.socialNetwork), this.publisherAccountService.updateOnboardingQuestionProgress(OnboardingQuestionProgresses.CONTACT_INFO)]).subscribe(data => {
      if (data[0] && data[1]) {
        this.router.navigate(['/dashboard/onboarding-question/third-question']);
        this.hideLoader();
      }
    },
    error => {
      this.hideLoader();
    })
  }
}
