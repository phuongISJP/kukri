import { Input, OnInit } from "@angular/core";
import { forkJoin } from "rxjs";
import { BaseComponent, CampaignService, CreativeService, CreativeSummary, ProductService, SiteService } from "src/app/shared";

export class CreativeResultComponent extends BaseComponent implements OnInit {
    @Input() selectedCampaignCategoryType;
    @Input() selectedCampaignCategoryTypeIndex;
    @Input() keyword;
    creativeSummaries: CreativeSummary[];
    brands = new Map();

    constructor(private creativeService: CreativeService,
        private campaignService: CampaignService,
        private siteService: SiteService) {
      super();
    }

    ngOnInit() {
      this.findData();
    }

    findData() {
      this.showLoader();
      forkJoin([this.creativeService.findCreatives(this.keyword, null, this.selectedCampaignCategoryTypeIndex),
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
}