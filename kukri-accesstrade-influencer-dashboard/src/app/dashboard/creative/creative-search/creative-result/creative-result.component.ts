import { Input, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { forkJoin } from "rxjs";
import { initialize as initializeScript } from './category-initial-script';
import { BaseComponent, CampaignService, CreativeService, CacheService,
  CreativeSummary, CATEGORY_CREATIVE_SIZE, SiteService,
  cacheName, ScrollCacheData, CreativeSearchCacheData } from "src/app/shared";

export class CreativeResultComponent extends BaseComponent implements OnInit {
    @Input() selectedCampaignCategoryType: string;
    @Input() selectedCampaignCategoryTypeIndex: string;
    @Input() keyword: string;
    @Input() categoryByPath: string;
    creativeSummaries: CreativeSummary[];
    brands = new Map();
    isNoResult: boolean = false;
    siteId: string = '';

    constructor(private creativeService: CreativeService,
        private campaignService: CampaignService,
        private siteService: SiteService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private cacheService: CacheService ) {
      super();
    }

    ngOnInit() {
      this.siteId = this.siteService.getCurrentSiteId();
      this.activatedRoute.queryParams.subscribe(queryParams => {
        this.keyword = queryParams.keyword;
        this.findData();
      });
    }

    findData() {
      if (this.cacheService.has(cacheName.creativeSearch)) {
        this.findCacheCreativeData();
      } else {
        this.findCreativeData();
      }
    }

    findCacheCreativeData() {
      const scrollCacheData: ScrollCacheData = this.cacheService.pop(cacheName.creativeSearch);
      const creativeSearchCacheData: CreativeSearchCacheData = scrollCacheData.data;
      this.creativeSummaries = creativeSearchCacheData.creativeSummaries;
      this.isNoResult = this.creativeSummaries.length === 0;
      this.brands = creativeSearchCacheData.brands;
      this.initScript();
      this.scrollTo(scrollCacheData.scrollY);
    }

    scrollTo(scrollY: number) {
      setTimeout(() => { window.scrollTo(0, scrollY) }, 100);
    }

    findCreativeData() {
      this.showLoader();
      forkJoin([this.creativeService.findCreatives(this.siteId, this.keyword, null, this.selectedCampaignCategoryTypeIndex, null, null, CATEGORY_CREATIVE_SIZE),
                this.campaignService.getCampaignsAvailableForInfluencer(this.siteId)])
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
      this.setScrollCacheData();
      this.router.navigateByUrl(`/dashboard/${this.selectedCampaignCategoryType.toLowerCase()}/brand-details?brand=${brandName}`);
    }

    redirectCreative(creativeId: string) {
      this.setScrollCacheData();
      this.router.navigateByUrl(`/dashboard/details/${creativeId}`);
    }

    setScrollCacheData() {
      const creativeSearchCacheData: CreativeSearchCacheData = new CreativeSearchCacheData(this.creativeSummaries, this.brands);
      const scrollCacheData: ScrollCacheData = new ScrollCacheData(creativeSearchCacheData, this.getScrollY());
      this.cacheService.set(cacheName.creativeSearch, scrollCacheData);
    }

    getScrollY() {
      return window.scrollY;
    }

    initScript() {
      initializeScript();
    }

    back() {
      this.router.navigateByUrl(`/dashboard/${this.categoryByPath}`);
    }
}