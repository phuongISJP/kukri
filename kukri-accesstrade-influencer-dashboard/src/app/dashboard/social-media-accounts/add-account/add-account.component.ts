import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService, ItemGroup, Site, SiteService, totalFollowerLevels } from 'src/app/shared';
import { CommonComponent } from '../common/common.component';

@Component({
  templateUrl: '../common/common.component.html',
  styleUrls: ['../social-media-accounts.component.css']

})
export class AddAccountComponent extends CommonComponent {
  submitButton = 'Add';
  titlePage = 'Add Account';
  page = 'add';

  constructor(protected siteService: SiteService,
    protected router: Router,
    protected categoryService: CategoryService) {
    super(siteService, router);
  }

  ngOnInit() {
    this.isNew = true;
    this.site = new Site;
    this.initTotalFollowerLevels();
    this.findCategories();
  }

  findCategories() {
    this.categoryService.getCategories().subscribe(categories => {
      const promotionCategoriesData = categories;
      promotionCategoriesData.forEach(data => {
        this.promotionCategories.push(new ItemGroup<string>(data.name, data.value, data.items, false));
      });
    });
  }

  initTotalFollowerLevels() {
    this.totalFollowerLevels.forEach(totalFollowerLevel => {
      totalFollowerLevel.checked = false;
    })
    this.totalFollowerLevels[0].checked = true;
    this.totalFollowers = this.totalFollowerLevels[0].level;
  }
}
