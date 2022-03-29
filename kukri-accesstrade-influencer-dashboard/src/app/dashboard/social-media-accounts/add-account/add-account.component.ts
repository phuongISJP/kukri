import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { BaseComponent, Item, ItemGroup, SocialMediaAccount, TotalFollowerLevel } from 'src/app/shared';
import { totalFollowerLevels } from '../../../shared/constants';
import { Location } from '@angular/common';
import { slideInOutAnimation } from 'src/app/shared/animations';

@Component({
  templateUrl: './add-account.component.html',
  styleUrls: ['../social-media-accounts.component.css'],
  animations: [slideInOutAnimation],
})
export class AddAccountComponent extends BaseComponent {
  socialMediaAccountName: string = "";
  socialMediaAccountUrl: string = "";
  totalFollowers: string = "";
  totalFollowerLevels: TotalFollowerLevel[] = totalFollowerLevels;
  promotionCategories: ItemGroup<string>[] = [];
  selectedPromotionCategories: Item<string>[] = [];
  animationState = 'in';
  hasFollowerNumbersMessage: boolean;
  countTotalFollowersSelection: number = 0;
  countAvailablePromotionCategorySelection: number = 0;
  constructor(private location: Location) {
    super();
  }

  ngOnInit() {
    let ecommerce = new ItemGroup('E-COMMERCE', 'E-COMMERCE');
    ecommerce.items = [new Item('Beauty&Health', 'Beauty&Health'),
    new Item('Books/Media', 'Books/Media'),
    new Item('Clothing/Apparel', 'Clothing/Apparel'),
    new Item('Computer & Electronics', 'Computer & Electronics')];
    let financial = new ItemGroup('FINANCIAL SERVICES', 'FINANCIAL SERVICES');
    financial.items = [new Item('Insurance', 'Insurance'),
    new Item('Loan', 'Loan')];
    this.promotionCategories = [ecommerce, financial,
      new ItemGroup('EDUCATION', 'EDUCATION'),
      new ItemGroup('ENTERTAINMENT', 'ENTERTAINMENT')];
    this.totalFollowers = this.totalFollowerLevels[0].level;
  }

  addAccount() {
  }

  onPromotionCategoryChanged(selectedPromotionCategories: ItemGroup<string>[]) {
    this.selectedPromotionCategories = selectedPromotionCategories;
    this.countAvailablePromotionCategorySelection++;
  }

  back() {
    this.location.back();
  }

  changeTotalFollowers(event: any) {
    this.totalFollowers = event.target.value;
    this.countTotalFollowersSelection++;
  }
}
