import {Component, Input} from '@angular/core';
import {Router} from '@angular/router';
import {
    cacheName,
    CacheService,
    CampaignsByBrand,
    CampaignService,
    CreativeSearchCacheData,
    CreativeSummary,
    ScrollCacheData
} from 'src/app/shared';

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
    isShowPanel: boolean;
    campaignId : number ;
    campaignsByBrand: CampaignsByBrand[] = [];
    isLoading: boolean;

    constructor(
        private router: Router,
        private cacheService: CacheService,
        private campaignService: CampaignService,
    ) {

    }

    ngOnInit() {
        this.findCreativeData();
    }

    findCreativeData() {
        this.isLoading = true;
        this.campaignService.campaignsByBrand$.subscribe({
            next: (campaignsByBrand: CampaignsByBrand[]) => {
                console.log(campaignsByBrand)
                this.campaignsByBrand = campaignsByBrand;
            },
            error: () => {
                this.isLoading = false;
            },
        });
    }

    openPanel() {
        this.campaignId = this.getCampaignId(this.creativeSummary.brandName);
        this.isShowPanel = true;
    }

    closePanel(event) {
        this.isShowPanel = event;
    }

    getCampaignId(brandName: string) {
        const selectedCampaign = this.campaignsByBrand.find(brand => brand.name === brandName);
        if (selectedCampaign) {
            return selectedCampaign.id;
        } else {
            return undefined;
        }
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

    details(brandName: string) {
        this.campaignId = this.getCampaignId(brandName);
        if(this.campaignId) this.router.navigateByUrl(`dashboard/${this.campaignId}/campaign-details`);
    }
}
