import { Component, OnInit } from '@angular/core';
import { initialize as initializeScript } from './brand-initial-script';
import { ActivatedRoute, Router } from '@angular/router';
import { SiteService } from 'src/app/shared/services';
import { BaseComponent } from 'src/app/shared/components';
import { BrandDetails, CreativeDetails } from 'src/app/shared/models/creative';
import { CreativeService } from 'src/app/shared/services/creative';
import { CampaignService } from '../../shared/services/campaign/index';
import { Brand } from 'src/app/shared/models/campaign';
import { Location } from '@angular/common';

@Component({
  selector: 'app-brand',
  templateUrl: './brand.component.html'
})
export class BrandComponent extends BaseComponent implements OnInit {
  creatives: CreativeDetails[];
  brands: Brand[];
  currentBrandName: string = '';
  currentBrandImg: string = '';
  currentCategoryName: string = '';
  siteId: string = '';

  constructor(
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private siteService: SiteService,
    private creativeService: CreativeService,
    private campaignService: CampaignService,
  ) {
    super();
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.currentBrandName = params.brand;
      this.currentCategoryName = params.categoryName;
      this.getCampaignsAvailableForInfluencer();
      this.getCreativesAvailableForInfluencers();
    });
  }

  ngAfterViewInit() {
    initializeScript();
  }

  getCreativesAvailableForInfluencers() {
    this.showLoader();
    this.creativeService.getCreativesAvailableForInfluencers(this.currentBrandName).subscribe((brandDetails: BrandDetails[]) => {
      if (brandDetails.length > 0) {
        this.creatives = brandDetails[0].creatives;
      } else {
        this.creatives = [];
      }
      this.hideLoader();
    });
  }

  getCampaignsAvailableForInfluencer() {
    this.showLoader();
    this.siteId = this.siteService.getCurrentSiteId();
    this.campaignService.getCampaignsAvailableForInfluencer(this.siteId).subscribe((brandDetails: any) => {
      if (this.currentCategoryName === "e-commerce") {
        this.brands = brandDetails['E-Commerce'];
      }
      if (this.currentCategoryName === "financial") {
        this.brands = brandDetails['Financial'];
      }
      if (this.currentCategoryName === "others") {
        this.brands = brandDetails['Others'];
      }

      this.currentBrandImg = this.brands.find(o => o.name === this.currentBrandName).imageUrl;
      this.hideLoader();
    });
  }

}
