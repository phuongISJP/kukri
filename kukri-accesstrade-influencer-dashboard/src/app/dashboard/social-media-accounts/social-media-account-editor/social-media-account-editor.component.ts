import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Item, ItemGroup, SocialMediaAccount, TotalFollowerLevel, totalFollowerLevels } from 'src/app/shared';

@Component({
  selector: 'app-social-media-account-editor',
  templateUrl: './social-media-account-editor.component.html',
  styleUrls: ['../social-media-accounts.component.css']
})
export class SocialMediaAccountEditorComponent implements OnInit {
  account: SocialMediaAccount;
  socialMediaAccountName: string = "";
  socialMediaAccountUrl: string = "";
  totalFollowers: string = "";
  totalFollowerLevels: TotalFollowerLevel[] = totalFollowerLevels;
  promotionCategories: ItemGroup<string>[] = [];
  selectedPromotionCategories: Item<string>[] = [];
  constructor(private location: Location) {
  }

  ngOnInit() {
    let item1 = new ItemGroup('E-COMMERCE', 'E-COMMERCE');
    item1.items = [new Item('Beauty&Health', 'Beauty&Health'),
    new Item('Books/Media', 'Books/Media'),
    new Item('Clothing/Apparel', 'Clothing/Apparel'),
    new Item('Fashion', 'Fashion'),
    new Item('Computer&Electronics', 'Computer&Electronics')];
    const promotionCategoriesData = [item1, new ItemGroup('FINANCIAL SERVICES', 'FINANCIAL SERVICES'),
      new ItemGroup('EDUCATION', 'EDUCATION'),
      new ItemGroup('ENTERTAINMENT', 'ENTERTAINMENT')];
    this.account = new SocialMediaAccount(1, "John Doe", "https://facebook.com/johndoe", "LEVEL2", ["Beauty&Health", "Fashion", "FINANCIAL SERVICES"]);
    this.socialMediaAccountName = this.account.name;
    this.socialMediaAccountUrl = this.account.url;
    this.totalFollowers = this.account.totalFollowers;
    this.promotionCategories = [];
    this.initTotalFollowerLevels();
    
    this.selectedPromotionCategories = this.account.categories.map(category => new Item<string>(category, category, true));
    promotionCategoriesData.forEach(data => {
      if (this.account.categories) {
        if (this.account.categories.find(category => category === data.name)) {
          this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, data.items, true));
        }
        else if (data.items) {
          let items: Item<string>[] = [];
          data.items.forEach(item => {
            if (this.account.categories.find(category => category === item.name)) {
              items.push(new Item<string>(item.name, item.value, true));
            } else {
              items.push(new Item<string>(item.name, item.value, false));
            }
          })
          this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, items, false));
        }
        else {
          this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, data.items, false));
        }
      } else {
        this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, data.items, false));
      }
    });
  }

  updateAccount() {
  }

  onPromotionCategoryChanged(selectedPromotionCategories: ItemGroup<string>[]) {
    this.selectedPromotionCategories = selectedPromotionCategories;
  }

  back() {
    this.location.back();
  }
  initTotalFollowerLevels() {
    this.totalFollowerLevels.forEach(totalFollowerLevel => {
      if(totalFollowerLevel.level === this.totalFollowers){
        totalFollowerLevel.checked = true;
      }else{
        totalFollowerLevel.checked = false;
      }})
  }

  changeTotalFollowers(event: any){
    this.totalFollowers = event.target.value;
  }
}


