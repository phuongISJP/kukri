import { Component, OnInit } from '@angular/core';
import { initialize as initializeScript } from './brand-initial-script';
import { ActivatedRoute, Router } from '@angular/router';
import { SiteService, LocalStorageService } from 'src/app/shared/services';
import { BaseComponent } from 'src/app/shared/components';
import { BrandDetails, CreativeDetails } from 'src/app/shared/models/creative';
import { CreativeService } from 'src/app/shared/services/creative';
import { CampaignService } from '../../shared/services/campaign/index';
import { Brand } from 'src/app/shared/models/campaign';
import { Location } from '@angular/common';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { localStorageName, sortBys, sortTypes } from '../../shared/constants';

@Component({
  selector: 'app-brand',
  templateUrl: './brand.component.html'
})
export class BrandComponent extends BaseComponent implements OnInit {
  creatives: CreativeDetails[];
  brands: Brand[];
  currentBrandName: string = '';
  currentBrandImageUrl: string = '';
  currentCategoryName: string = '';
  siteId: string = '';
  sortBy: string = '';
  sortType: string = '';
  sortName: string = '';
  sortBys = sortBys;
  sortTypes = sortTypes;
  products = [];

  constructor(
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private siteService: SiteService,
    private creativeService: CreativeService,
    private campaignService: CampaignService,
    private localStorageService: LocalStorageService) {
    super();
    this.initSortElementFromLocalStorage();
  }

  ngOnInit() {
    this.setCurrentCategoryNameFromPathParams();
    this.siteId = this.siteService.getCurrentSiteId();
    this.route.queryParams.subscribe(queryParams => {
      this.currentBrandName = queryParams.brand;
      this.sortBy = queryParams.sortBy;
      this.sortType = queryParams.sortType;
      this.showLoader();
      forkJoin([
        this.creativeService.findCreatives(null, this.currentBrandName, null, this.sortBy, this.sortType),
        this.campaignService.getCampaignsAvailableForInfluencer(this.siteId)
      ]).subscribe(
        ([brandDetails, categoryDetails]) => {
          if (brandDetails.length > 0) {
            this.creatives = brandDetails[0].creatives;
          } else {
            this.creatives = [];
          }

          if (this.currentCategoryName === "e-commerce") {
            this.brands = categoryDetails['E-Commerce'];
          } else if (this.currentCategoryName === "financial") {
            this.brands = categoryDetails['Financial'];
          } else {
            this.brands = categoryDetails['Others'];
          }

          this.currentBrandImageUrl = this.brands.find(o => o.name === this.currentBrandName).imageUrl;
          this.hideLoader();
        },
        error => {
          this.hideLoader();
        });
    });
  }

  setCurrentCategoryNameFromPathParams() {
    this.route.params.subscribe(params => {
      this.currentCategoryName = params.categoryName;
    });
  }

  ngAfterViewInit() {
    initializeScript();
  }

  initSortElementFromLocalStorage() {
    const sortByStorage = this.localStorageService.getStringItem( localStorageName.sortBy);
    const sortTypeStorage = this.localStorageService.getStringItem( localStorageName.sortType);
    const sortBy = this.getSortBy(sortByStorage);
    const sortType = this.getSortType(sortTypeStorage);
    this.sortName = this.getSortedFromLocalStorage(sortBy, sortType)
  }

  sortProductCreative(sortBy, sortType) {
      if(sortBy == this.sortBys.DEFAULT) {
          this.sortName = sortBy.value;
          this.router.navigate( [], { queryParams: {brand: this.currentBrandName}});
      } else {
          this.sortName = [sortBy.value, '-', sortType.value].join(' ');
          this.router.navigate( [], { queryParams: {brand: this.currentBrandName, sortBy: sortBy.name, sortType: sortType.name }});
          this.localStorageService.setItem( localStorageName.sortType, sortType.name );
      }
      this.localStorageService.setItem( localStorageName.sortBy, sortBy.name );
  }

  getSortBy(name: string) {
      for(const index in sortBys) {
          if(name == sortBys[index].name) {
              return sortBys[index];
          }
      }
      return sortBys.DEFAULT;
  }

  getSortType(name: string) {
      for(const index in sortTypes) {
          if(name == sortTypes[index].name) {
              return sortTypes[index];
          }
      }
      return sortTypes.DESC;
  }

  getSortedFromLocalStorage(sortBy, sortType) {
    return sortBy == this.sortBys.DEFAULT ? sortBy.value : [sortBy.value, '-', sortType.value].join(' ');
}
}
