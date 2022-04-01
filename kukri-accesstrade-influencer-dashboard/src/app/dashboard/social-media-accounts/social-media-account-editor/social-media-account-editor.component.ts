import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Item, ItemGroup, Site, TotalFollowerLevel, totalFollowerLevels } from 'src/app/shared';

@Component({
  selector: 'app-social-media-account-editor',
  templateUrl: './social-media-account-editor.component.html',
  styleUrls: ['../social-media-accounts.component.css']
})
export class SocialMediaAccountEditorComponent implements OnInit {
  site: Site;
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
    this.site = new Site();
    this.site.id = 1;
    this.site.name = "John Doe";
    this.site.url = "https://facebook.com/johndoe";
    this.site.categories = [new Item("Beauty&Health", "Beauty&Health"), new Item("Fashion", "Fashion"), new Item("FINANCIAL SERVICES", "FINANCIAL SERVICES")];
    this.site.totalFollowers = "LEVEL2";
    this.socialMediaAccountName = this.site.name;
    this.socialMediaAccountUrl = this.site.url;
    this.totalFollowers = this.site.totalFollowers;
    this.initTotalFollowerLevels();
    
    this.selectedPromotionCategories = this.site.categories.map(category => new Item(category.name, category.value, true));
    promotionCategoriesData.forEach(data => {
      if (this.site.categories) {
        if (this.site.categories.some(category => category.name === data.name)) {
          this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, data.items, true));
        }
        else if (data.items) {
          let items: Item<string>[] = [];
          data.items.forEach(item => {
            if (this.site.categories.find(category => category.name === item.name)) {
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


