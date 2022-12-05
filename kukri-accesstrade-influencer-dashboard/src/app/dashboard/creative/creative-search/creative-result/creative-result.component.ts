import {Input, OnInit} from "@angular/core";
import {ActivatedRoute, Router} from "@angular/router";
import {forkJoin} from "rxjs";
import {initialize as initializeScript} from './category-initial-script';
import {
    BaseComponent,
    cacheName,
    CacheService,
    CampaignService,
    CATEGORY_CREATIVE_SIZE,
    CreativeSearchCacheData,
    CreativeService,
    CreativeSummary,
    ScrollCacheData,
    SiteService
} from "src/app/shared";

export class CreativeResultComponent extends BaseComponent implements OnInit {
    @Input() selectedCampaignCategoryType: string;
    @Input() selectedCampaignCategoryTypeIndex: string;
    @Input() keyword: string;
    @Input() categoryByPath: string;
    creativeSummaries: CreativeSummary[];
    brands = new Map();
    isNoResult: boolean = false;
    siteId: string = '';
    campaignsByBrand : any[] = [];
    isVisibleAffiliationLinkUrls : boolean = false;
    campaignIndex: number;
    isShowPanel: boolean = false;
    selectedIndex: number;
    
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
        this.campaignsByBrand = (data[1][this.selectedCampaignCategoryType]);
        this.hideLoader();
        this.initScript();
      });
    }
    
    initScript() {
      initializeScript();
    }

    back() {
      this.router.navigateByUrl(`/dashboard/${this.categoryByPath}`);
    }
}