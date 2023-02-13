import {CATEGORY_NAME_MAP} from './../../shared/constants/category';
import {Component, OnInit} from '@angular/core';
import {initialize as initializeScript} from './brand-initial-script';
import {ActivatedRoute, Router} from '@angular/router';
import {
    CacheService,
    CampaignService,
    CreativeService,
    PublisherAccountService,
    SiteService
} from 'src/app/shared/services';
import {BaseComponent} from 'src/app/shared/components';
import {CreativeDetails, QuickLink, TextLink} from 'src/app/shared/models/creative';
import {Brand, BrandCacheData, ScrollCacheData} from 'src/app/shared/models';
import {Location} from '@angular/common';
import {forkJoin} from 'rxjs/observable/forkJoin';
import {cacheName, localStorageName} from '../../shared/constants'
import {env} from 'src/environments/environment';

const maxNumberOfCreativesPerBrand = 100;

@Component({
    selector: 'app-brand',
    templateUrl: './brand.component.html',
    styleUrls: ['./brand.component.css']

})
export class BrandComponent extends BaseComponent implements OnInit {
    creatives: CreativeDetails[];
    brands: Brand[];
    currentBrandId: string = '';
    currentBrandName: string = '';
    currentBrandImageUrl: string = '';
    currentCategoryName: string = '';
    siteId: string = '';
    brandId : string = '';
    searchedKeyword: string;
    campaignCategoryType: string;
    inpageLink: string;
    hasPageLink: boolean = false;
    quickLink: QuickLink;
    textLinks: TextLink[];
    campaignId: number;
    campaignName: string;
    isFailed: boolean = false;
    isLoading: boolean;
    isShowPanel: boolean = false;

    constructor(
        private location: Location,
        private router: Router,
        private route: ActivatedRoute,
        private siteService: SiteService,
        private creativeService: CreativeService,
        private campaignService: CampaignService,
        private cacheService: CacheService,
        private publisherAccountService: PublisherAccountService,
        ) {
        super();
    }

    ngOnInit() {
        this.setCurrentCategoryNameFromPathParams();
        this.siteId = this.siteService.getCurrentSiteId();
        this.route.queryParams.subscribe(queryParams => {
            this.currentBrandName = decodeURIComponent(queryParams.brand);
            this.searchedKeyword = queryParams.keyword;
            this.getData();
        });
        this.getInPageLink();
    }

    getData() {
        if (this.cacheService.has(cacheName.brand)) {
            this.getCacheBrandData();
        } else {
            this.getBrandData();
        }
    }

    getCacheBrandData() {
        const scrollCacheData: ScrollCacheData = this.cacheService.pop(cacheName.brand);
        const brandCacheData: BrandCacheData = scrollCacheData.data;
        this.brands = brandCacheData.brands;
        this.creatives = brandCacheData.creatives;
        this.setBrandData();
        this.scrollTo(scrollCacheData.scrollY);
    }

    scrollTo(scrollY) {
        setTimeout(() => {
            window.scrollTo(0, scrollY);
        }, 100);
    }

    getBrandData() {
        this.showLoader();
        forkJoin([
            this.creativeService.findCreatives(this.siteId, this.searchedKeyword, this.currentBrandName, null, null, null, maxNumberOfCreativesPerBrand),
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
                this.setBrandData();
            },
            error => {
                this.hideLoader();
            });
    }

    setBrandData() {
        this.campaignCategoryType = CATEGORY_NAME_MAP[this.currentCategoryName];
        const brandData = this.brands.find(o => o.name === this.currentBrandName);
		this.currentBrandId = brandData != undefined ? brandData.id : '';
        this.currentBrandImageUrl = brandData != undefined ? brandData.imageUrl : '';
        this.initScript();
        this.generateAffiliation();
    }

    generateAffiliation() {
        this.campaignService.isAffiliated( Number( this.currentBrandId ), Number( this.siteId ) )
            .subscribe(
                isAffiliated => {
                    if ( Boolean( isAffiliated ) ) {
                        this.hideLoader();
                    } else {
                        this.campaignService.applyCampaigns( this.siteId, [Number( this.currentBrandId )] )
                            .subscribe( () => {
                                    this.hideLoader();
                                },
                                error => {
                                    this.hideLoader();
                                }
                            );
                    }
                },
                error => {
                    this.hideLoader();
                }
            );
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
        this.router.navigate(['dashboard', this.currentCategoryName, 'brand-details'], {
            queryParams: {brand: this.encodeURIComponent(brand)},
            replaceUrl: true
        });
    }

    back() {
        this.location.back();
    }

    initScript() {
        initializeScript();
    }

    redirectTo(id: string) {
        const searchCacheData: BrandCacheData = new BrandCacheData(this.creatives, this.brands);
        const scrollCacheData: ScrollCacheData = new ScrollCacheData(searchCacheData, this.getScrollY());
        this.cacheService.set(cacheName.brand, scrollCacheData);
        this.router.navigate(['/dashboard/details/', id]);
    }

    getScrollY() {
        return window.scrollY;
    }

    getInPageLink() {
        this.publisherAccountService.generateSingleSignOnKey().subscribe((res: string) => {
            const aes256Secret = res;
            this.inpageLink = env.inpageLink + `${aes256Secret}`;
            this.hasPageLink = env.allowAccessInpageLinks[localStorage.getItem(localStorageName.countryCode)];
        });
    }
    
    getAffiliationLinks() {
        this.brandId = this.brands.find(o => o.name === this.currentBrandName).id;
        this.isShowPanel = true;
    }

    closePanel(event: boolean) {
        this.isShowPanel = event;
    }
}
