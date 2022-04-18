import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService, Item, ItemGroup, Site, SiteService } from 'src/app/shared';
import { CommonComponent } from '../common/common.component';

@Component({
  templateUrl: '../common/common.component.html',
  styleUrls: ['../social-media-accounts.component.css']

})
export class AddAccountComponent extends CommonComponent {
  submitButton = 'Add account';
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
}
