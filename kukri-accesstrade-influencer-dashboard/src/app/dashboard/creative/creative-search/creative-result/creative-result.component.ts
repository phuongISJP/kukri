import { Input, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { forkJoin } from "rxjs";
import { initialize as initializeScript } from './category-initial-script';
import { BaseComponent, CampaignService, CreativeService, CreativeSummary, CATEGORY_CREATIVE_SIZE, SiteService } from "src/app/shared";

export class CreativeResultComponent extends BaseComponent implements OnInit {
    @Input() selectedCampaignCategoryType: string;
    @Input() selectedCampaignCategoryTypeIndex: string;
    @Input() keyword: string;
    @Input() categoryByPath: string;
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
      forkJoin([this.creativeService.findCreatives(this.keyword, null, this.selectedCampaignCategoryTypeIndex, null, null, CATEGORY_CREATIVE_SIZE),
                this.campaignService.getCampaignsAvailableForInfluencer(this.siteService.getCurrentSiteId())])
                .subscribe(data => {
        this.creativeSummaries = data[0];
        this.isNoResult = this.creativeSummaries.length === 0;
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

    back() {
      this.router.navigateByUrl(`/dashboard/${this.categoryByPath}`);
    }
}