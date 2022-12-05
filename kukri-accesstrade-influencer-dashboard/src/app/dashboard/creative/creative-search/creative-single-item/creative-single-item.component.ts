import {Component, Input, OnInit} from "@angular/core";
import {Router} from "@angular/router";
import {cacheName, CacheService, CreativeSearchCacheData, CreativeSummary, ScrollCacheData} from "src/app/shared";

@Component({
    selector: 'creative-single-item',
    templateUrl: './creative-single-item.component.html'
})
export class CreativeSingleItemComponent {
    @Input() selectedCampaignCategoryType: string;
    @Input() creativeSummaries: CreativeSummary[];
    @Input() creativeSummary: CreativeSummary;
    @Input() brands: Map<string, any> = new Map();
    @Input() siteId: string ;
    @Input() campaignsByBrand : any[];
    isShowPanel: boolean;
    campaignId : string ;

    constructor(
        private router: Router,
        private cacheService: CacheService
    ) {

    }

    openPanel() {
        this.campaignId = this.getCampaignId(this.creativeSummary.brandName);
        this.isShowPanel = true;
    }

    closePanel(event) {
        this.isShowPanel = event;
    }

    getCampaignId(brandName: string) {
        const brandId = this.campaignsByBrand.find(brand => brand.name === brandName).id;
        return brandId;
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
}