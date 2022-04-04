import { Component } from '@angular/core';
import { Item, ItemGroup, TotalFollowerLevel } from 'src/app/shared';
import { Location } from '@angular/common';
import { CommonComponent } from '../common/common.component';
@Component({
  templateUrl: '../common/common.component.html',
  styleUrls: ['../social-media-accounts.component.css']

})
export class AddAccountComponent extends CommonComponent {
  submitButton = 'Add account';
  titlePage = 'Add Account';
  constructor(protected location: Location) {
    super(location);
  }

  ngOnInit() {
    let eCommerce = new ItemGroup('E-COMMERCE', 'E-COMMERCE');
    eCommerce.items = [new Item('Beauty&Health', 'Beauty&Health'),
    new Item('Books/Media', 'Books/Media'),
    new Item('Clothing/Apparel', 'Clothing/Apparel'),
    new Item('Computer & Electronics', 'Computer & Electronics')];
    let financial = new ItemGroup('FINANCIAL SERVICES', 'FINANCIAL SERVICES');
    financial.items = [new Item('Insurance', 'Insurance'),
    new Item('Loan', 'Loan')];
    this.promotionCategories = [eCommerce, financial,
      new ItemGroup('EDUCATION', 'EDUCATION'),
      new ItemGroup('ENTERTAINMENT', 'ENTERTAINMENT')];
    this.totalFollowers = this.totalFollowerLevels[0].level;
    this.isNew = true;
  }
}
