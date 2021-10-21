import { CATEGORY_NAME_MAP } from './../../shared/constants/category';
import { Component, OnInit } from '@angular/core';
import { initialize as initializeScript } from './brand-initial-script';
import { ActivatedRoute, Router } from '@angular/router';
import { SiteService} from 'src/app/shared/services';
import { BaseComponent } from 'src/app/shared/components';
import { CreativeDetails } from 'src/app/shared/models/creative';
import { CreativeService } from 'src/app/shared/services/creative';
import { CampaignService } from '../../shared/services/campaign/index';
import { Brand } from 'src/app/shared/models';
import { Location } from '@angular/common';
import { forkJoin } from 'rxjs/observable/forkJoin';

const maxNumberOfCreativesPerBrand = 100;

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
  campaignCategoryType: string;

  constructor(
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private siteService: SiteService,
    private creativeService: CreativeService,
    private campaignService: CampaignService) {
    super();
  }

  ngOnInit() {
    this.setCurrentCategoryNameFromPathParams();
    this.siteId = this.siteService.getCurrentSiteId();
    this.route.queryParams.subscribe(queryParams => {
      this.currentBrandName = decodeURIComponent( queryParams.brand);
      this.searchedKeyword = queryParams.keyword;
      this.showLoader();
      forkJoin([
        this.creativeService.findCreatives(this.searchedKeyword, this.currentBrandName, null, null, null, maxNumberOfCreativesPerBrand),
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
          this.campaignCategoryType = CATEGORY_NAME_MAP[this.currentCategoryName];
          this.currentBrandImageUrl = this.brands.find(o => o.name === this.currentBrandName).imageUrl;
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
          brandPage: 1,
          campaignCategoryType: this.campaignCategoryType
        },
        queryParamsHandling: 'merge'
      });
    }
  }

  switchBrand(brand: string) {
    this.router.navigate(['dashboard', this.currentCategoryName, 'brand-details'], {queryParams: {brand: this.encodeURIComponent(brand)}, replaceUrl: true});
  }

  back() {
    this.location.back();
  }

  initScript() {
    initializeScript();
  }
}
