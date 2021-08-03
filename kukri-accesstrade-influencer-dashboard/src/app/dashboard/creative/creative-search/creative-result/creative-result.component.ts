import { Input, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { forkJoin } from "rxjs";
import { BaseComponent, CampaignService, CreativeService, CreativeSummary, ProductService, SiteService } from "src/app/shared";

export class CreativeResultComponent extends BaseComponent implements OnInit {
    @Input() selectedCampaignCategoryType: string;
    @Input() selectedCampaignCategoryTypeIndex: string;
    creativeSummaries: CreativeSummary[];
    brands = new Map();

    constructor(private creativeService: CreativeService,
        private campaignService: CampaignService,
        private siteService: SiteService,
        private router: Router) {
      super();
    }

    ngOnInit() {
      this.findData();
    }

    findData() {
      this.showLoader();
      forkJoin([this.creativeService.findCreatives(null, null, this.selectedCampaignCategoryTypeIndex, null, null),
                this.campaignService.getCampaignsAvailableForInfluencer(this.siteService.getCurrentSiteId())])
                .subscribe(data => {
        this.creativeSummaries = data[0];
        this.brands = new Map();
        data[1][this.selectedCampaignCategoryType].forEach(brand => {
          this.brands.set(brand.name, brand.imageUrl);
        });
        this.hideLoader();
      });
    }

    redirectBrand(brandName: string) {
      this.router.navigateByUrl(`/dashboard/${this.selectedCampaignCategoryType.toLowerCase()}/brand-details?brand=${brandName}`);
    }

    redirectCreative(creativeId: string) {
      console.log(creativeId);
      this.router.navigateByUrl(`/dashboard/details/${creativeId}`);
    }
}