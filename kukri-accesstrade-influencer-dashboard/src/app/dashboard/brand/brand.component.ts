import { Component, OnInit } from '@angular/core';
import { initialize as initializeScript } from './brand-initial-script';
import { ActivatedRoute, Router } from '@angular/router';
import { SiteService, LocalStorageService } from 'src/app/shared/services';
import { BaseComponent } from 'src/app/shared/components';
import { BrandDetails, CreativeDetails } from 'src/app/shared/models/creative';
import { CreativeService } from 'src/app/shared/services/creative';
import { CampaignService } from '../../shared/services/campaign/index';
import { Brand, ProductSort } from 'src/app/shared/models';
import { Location } from '@angular/common';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
  selector: 'app-brand',
  templateUrl: './brand.component.html',
  styleUrls: ['./brand.component.css']
})
export class BrandComponent extends BaseComponent implements OnInit {
  creatives: CreativeDetails[];
  brands: Brand[];
  currentBrandName: string = '';
  currentBrandImageUrl: string = '';
  currentCategoryName: string = '';
  siteId: string = '';
  searchedKeyword: string;
  sortBy: string = '';
  sortType: string = '';
  products = [];
  isShowCreative: boolean = false;
  isShowProduct: boolean = false;
  productSort: ProductSort;

  constructor(
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private siteService: SiteService,
    private creativeService: CreativeService,
    private campaignService: CampaignService,
    private localStorageService: LocalStorageService) {
    super();
  }

  ngOnInit() {
    this.setCurrentCategoryNameFromPathParams();
    this.siteId = this.siteService.getCurrentSiteId();
    this.route.queryParams.subscribe(queryParams => {
      this.currentBrandName = queryParams.brand;
      this.searchedKeyword = queryParams.keyword;
      this.sortBy = queryParams.sortBy;
      this.sortType = queryParams.sortType;
      this.productSort = new ProductSort(null, this.currentBrandName, null, this.sortBy, this.sortType);
      this.showLoader();
      forkJoin([
        this.creativeService.findCreatives(this.searchedKeyword, this.currentBrandName, null, this.sortBy, this.sortType),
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
          this.isShowCreative = this.creatives.length > 0;
          this.isShowProduct = this.products.length > 0;
          this.initScript();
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

  redirectSearch(keyword: string) {
    if (keyword) {
      this.router.navigate(['/dashboard/search'], {
        queryParams: {
          keyword: keyword,
          brandPage: 1
        },
        queryParamsHandling: 'merge',
        replaceUrl: true
      });
    }
  }

  enterSearchText( event: any ) {
    const keyword = event.target.value;
    this.redirectSearch( keyword );
  }

  switchBrand(brand: string) {
    this.router.navigate(['dashboard', this.currentCategoryName, 'brand-details'], {queryParams: {brand: brand}, replaceUrl: true});
  }

  back() {
    this.location.back();
  }

  initScript() {
    initializeScript();
  }
}
