import { Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  Item,
  ItemGroup,
  OnboardingQuestionProgresses,
  PublisherAccountService,
  Site,
  SiteService,
  siteTypes,
  SOCIAL_MEDIA_TYPE_URL,
  TotalFollowerLevel,
  totalFollowerLevels,
  validParternUrl
} from 'src/app/shared';
import { Location } from '@angular/common';
import { socialMediaType } from 'src/app/shared';
export class CommonComponent implements OnInit {
  site: Site;
  socialMediaAccountName: string = "";
  socialMediaAccountUrl: string = "";
  totalFollowers: string = "";
  totalFollowerLevels: TotalFollowerLevel[] = totalFollowerLevels;
  promotionCategories: ItemGroup<any>[] = [];
  selectedPromotionCategories: Item<any>[] = [];
  countTotalFollowersSelection: number = 0;
  countAvailablePromotionCategorySelection: number = 0;
  isNew: boolean = false;
  limit: number = 2;
  isCheckedTwoTimes: boolean = false;
  isLoading: boolean = false;
  isFailed: boolean = false;
  isChangedTotalFollowers: boolean = false;
  titlePage: string;
  @Input() isOnboardingQuestion = false;
  validParternUrl = validParternUrl;

  constructor(protected siteService: SiteService,
    protected router: Router,
    protected location: Location,
    protected publisherAccountService: PublisherAccountService) {
  }

  ngOnInit() {
  }

  changeTotalFollowers(event: any) {
    this.totalFollowers = event.target.value;
    this.countTotalFollowersSelection++;
    if (this.site.totalFollowerLevel != this.totalFollowers) {
      this.isChangedTotalFollowers = true;
    } else {
      this.isChangedTotalFollowers = false;
    }
  }

  onPromotionCategoryChanged(selectedPromotionCategories: Item<string>[]) {
    this.selectedPromotionCategories = selectedPromotionCategories.sort((categorie1, categorie2) => {
      return categorie1.name.localeCompare(categorie2.name)
    });
    if (selectedPromotionCategories.length == this.limit && !this.isCheckedTwoTimes) {
      this.isCheckedTwoTimes = true;
    }
  }

  onProgressChecked(countChecked: number) {
    this.countAvailablePromotionCategorySelection = countChecked;
  }

  submitSocialMediaAccountForm() {
    this.isLoading = true;
    this.isFailed = false;
    this.site.name = this.socialMediaAccountName;
    this.site.url = this.socialMediaAccountUrl;
    this.site.type = siteTypes.INFLUENCER;
    this.site.socialMediaType = this.getSocialMediaTypeBy(this.socialMediaAccountUrl);
    this.site.totalFollowerLevel = this.totalFollowers;
    this.site.categories = this.selectedPromotionCategories.map(item => new Item(item.name, item.value));
    this.siteService.upsertSite(this.site).subscribe(
      (updatedSite: Site) => {
        if (updatedSite && updatedSite.id > 0) {
          if (this.isOnboardingQuestion) {
            this.publisherAccountService.updateQuestionProcess(OnboardingQuestionProgresses.AFFILIATE_MARKETING_EXPERIENCE).subscribe(questionRes => {
              if (questionRes) {
                this.router.navigate(['/dashboard/onboarding-question/first-question/add-more-account']);
              }
            },
            error => {
              this.isFailed = true;
              this.isLoading = false;
            })
          } else if (this.isNew) {
            this.location.back();
          } else {
            this.router.navigate(['/dashboard/account/social-media-accounts', updatedSite.id, 'account-details']);
          }
        } else {
          this.isFailed = true;
          this.isLoading = false;
        }
      },
      error => {
        this.isFailed = true;
        this.isLoading = false;
      }
    );
  }

  getSocialMediaTypeBy(url: string) {
    let socialAccountMediaType = socialMediaType.other;
    SOCIAL_MEDIA_TYPE_URL.forEach((value: Array<string>, key: string) => {
      value.forEach(element => {
        if (url.includes(element)) {
          socialAccountMediaType = key;
        }
      });
    });
    return socialAccountMediaType;
  }

  isChangedTextInfo(): boolean {
    return this.socialMediaAccountName != this.site.name || this.socialMediaAccountUrl != this.site.url;
  }

  isChangedCategory(): boolean {
    let isChangeCategory = false;
    if (this.selectedPromotionCategories.length != this.site.categories.length){
      isChangeCategory = true; 
    }
    this.selectedPromotionCategories.forEach(data => {
      if (this.site.categories) {
        if (!this.site.categories.some(category => category.name === data.name)) {
          isChangeCategory = true;
        }
      }
    });
    return isChangeCategory;
  }
}
