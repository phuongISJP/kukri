import { Input, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { forkJoin } from "rxjs";
import { BaseComponent, CampaignService, CreativeService, CreativeSummary, ProductService, SiteService } from "src/app/shared";
import { initialize as initializeScript } from './category-initial-script';

export class CreativeResultComponent extends BaseComponent implements OnInit {
    @Input() selectedCampaignCategoryType: string;
    @Input() selectedCampaignCategoryTypeIndex: string;
    @Input() keyword: string;
    creativeSummaries: CreativeSummary[];
    brands = new Map();
    isNoResult: boolean = false;
    
    constructor(private creativeService: CreativeService,
        private campaignService: CampaignService,
        private siteService: SiteService,
        private router: Router,
        private activatedRoute: ActivatedRoute ) {
      super();
    }

    ngOnInit() {
      this.activatedRoute.queryParams.subscribe(queryParams => {
        this.keyword = queryParams.keyword;
        this.findData();
      });
    }

    findData() {
      this.showLoader();
      forkJoin([this.creativeService.findCreatives(this.keyword, null, this.selectedCampaignCategoryTypeIndex, null, null),
                this.campaignService.getCampaignsAvailableForInfluencer(this.siteService.getCurrentSiteId())])
                .subscribe(data => {
        this.creativeSummaries = data[0];
        this.isNoResult = this.creativeSummaries.length === 0;
        console.log(this.isNoResult);
        this.brands = new Map();
        data[1][this.selectedCampaignCategoryType].forEach(brand => {
          this.brands.set(brand.name, brand.imageUrl);
        });
        this.hideLoader();
        this.initScript();
      });
    }

    redirectBrand(brandName: string) {
      this.router.navigateByUrl(`/dashboard/${this.selectedCampaignCategoryType.toLowerCase()}/brand-details?brand=${brandName}`);
    }

    redirectCreative(creativeId: string) {
      this.router.navigateByUrl(`/dashboard/details/${creativeId}`);
    }
    
    initScript() {
      initializeScript();
    }
}