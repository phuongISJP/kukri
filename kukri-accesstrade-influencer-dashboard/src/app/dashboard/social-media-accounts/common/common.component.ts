import { OnInit } from '@angular/core';
import { Item, ItemGroup, Site, TotalFollowerLevel, totalFollowerLevels } from 'src/app/shared';
import { Location } from '@angular/common';

export class CommonComponent implements OnInit {
  site: Site;
  socialMediaAccountName: string = "";
  socialMediaAccountUrl: string = "";
  totalFollowers: string = "";
  totalFollowerLevels: TotalFollowerLevel[] = totalFollowerLevels;
  promotionCategories: ItemGroup<string>[] = [];
  selectedPromotionCategories: Item<string>[] = [];
  countTotalFollowersSelection: number = 0;
  countAvailablePromotionCategorySelection: number = 0;
  isNew: boolean = false;
  limit: number = 2;
  isCheckedTwoTimes: boolean = false;
  constructor() {
  }

  ngOnInit() {
  }

  changeTotalFollowers(event: any) {
    this.totalFollowers = event.target.value;
    this.countTotalFollowersSelection++;
  }

  onPromotionCategoryChanged(selectedPromotionCategories: Item<string>[]) {
    this.selectedPromotionCategories = selectedPromotionCategories;
    if(selectedPromotionCategories.length == this.limit && !this.isCheckedTwoTimes){
      this.isCheckedTwoTimes = true;
    }
  }

  onProgressChecked(countChecked: number) {
    this.countAvailablePromotionCategorySelection = countChecked;
  }

  submitSocialMediaAccountForm() {

  }
}
