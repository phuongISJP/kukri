import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  Item,
  ItemGroup,
  Site,
  SiteService,
  SOCIAL_MEDIA_TYPE_URL,
  TotalFollowerLevel,
  totalFollowerLevels
} from 'src/app/shared';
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

  constructor(protected siteService: SiteService,
    protected router: Router) {
  }

  ngOnInit() {
  }

  changeTotalFollowers(event: any) {
    this.totalFollowers = event.target.value;
    this.countTotalFollowersSelection++;
  }

  onPromotionCategoryChanged(selectedPromotionCategories: Item<string>[]) {
    this.selectedPromotionCategories = selectedPromotionCategories;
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
    this.site.socialMediaType = this.getSocialMediaTypeBy(this.socialMediaAccountUrl);
    this.site.totalFollowerLevel = this.totalFollowers;
    this.site.categories = [];
    this.site.categories = this.selectedPromotionCategories.map(item => new Item(item.name, item.value));
    this.siteService.upsertSite(this.site).subscribe(
      (updatedSite: Site) => {
        if (updatedSite && updatedSite.id > 0) {
          if (this.isNew) {
            this.router.navigate(['/dashboard/account/social-media-accounts']);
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
          socialAccountMediaType =  key;
        }
      });
    });
    return socialAccountMediaType;
  }
}
