import { CATEGORY_NAME_MAP } from './../../shared/constants/category';
import { ALL } from './../../shared/models/filter/category-filter.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ProductSummary } from '../../shared/models/product-result';
import { CampaignService, CreativeService, LocalStorageService, ProductService, SiteService, CacheService } from '../../shared/services';
import { localStorageName, mainCategoryType, MAIN_CATEGORY_TYPES, sortBys, cacheName } from '../../shared/constants';
import { initialize as initializeScript } from './search-initial-script';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BaseComponent } from "src/app/shared";
import { CreativeSummary, CreativeDetails, ProductSort } from '../../shared/models';
import { ScrollCacheData } from 'src/app/shared/models/cache/scroll-cache-data.model';
import { SearchCacheData } from 'src/app/shared/models/cache/search-cache-data.model';

const maxRecordPerPage = 20;
const maxNumberOfDocuments = 500;
const maxNumberOfCreativesPerBrand = 100;

@Component( {
    selector: 'app-search',
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.css']
})
export class SearchComponent extends BaseComponent implements OnInit {

    products = [];
    creativeSummarys: CreativeSummary[] = [];
    creatives: CreativeDetails[] = [];
    isShowCreative: boolean = false;
    isShowProduct: boolean = false;
    siteId: string =  '';
    startIndex: number = 0;
    keyword: string = '';
    campaignCategoryType: string = '';
    categories: string = '';
    minPrice: number;
    maxPrice: number;
    isSearching: boolean = false;
    isLimitReached: boolean = false;
    isNoMoreResult: boolean = false;
    sortBy: string = '';
    sortType: string = '';
    searchCount: number = 0;
    productSort: ProductSort;
    selectedBrand: string = ALL;
    brands: string[] = [];
    ecommerceBrands: string[] = [];
    isBrandPage: number;
    searchedKeyword: string;

    isCategoryPage: number;
    selectedCampaignCategory: string;
    readonly campaignCategoryTypes = MAIN_CATEGORY_TYPES ;

    constructor( private route: ActivatedRoute, private location: Location,
            private localStorageService: LocalStorageService,
            private productService: ProductService, private router: Router, private creativeService: CreativeService,
            private campaignService: CampaignService,
            private siteService: SiteService,
            private cacheService: CacheService ) {
        super();
        this.siteId = this.localStorageService.getStringItem( localStorageName.currentSiteId );
    }

    ngOnInit() {
        this.route.queryParams.subscribe( params => {
            this.keyword = params.keyword;
            this.selectedBrand = params.brand;
            this.campaignCategoryType = params.campaignCategoryType;
            this.selectedCampaignCategory = mainCategoryType[this.campaignCategoryType];
            this.categories = params.categories;
            this.minPrice = params.minPrice;
            this.maxPrice = params.maxPrice;
            this.sortBy = params.sortBy;
            this.sortType = params.sortType;
            this.isBrandPage = params.brandPage;
            this.isCategoryPage = params.categoryPage;
            this.getBrands();
            this.getData();
        });
    }

    getData() {
        if (this.cacheService.has(cacheName.search)) {
            this.getCacheCreativeProductSummaries();
        } else {
            this.getCreativeProductSummaries();
        }
    }

    getCacheCreativeProductSummaries() {
        const scrollCacheData: ScrollCacheData = this.cacheService.pop(cacheName.search);
        const searchCacheData: SearchCacheData = scrollCacheData.data;
        this.searchedKeyword = searchCacheData.searchedKeyword;
        this.products = searchCacheData.products;
        this.creatives = searchCacheData.creatives;
        this.searchCount = searchCacheData.searchCount;
        this.isShowCreative = this.creatives.length > 0;
        this.isShowProduct = this.products.length > 0;
        this.isSearching = false;
        this.startIndex = searchCacheData.startIndex;
        this.changeDefaultSortBy(this.isShowProduct, this.isShowCreative);
        this.initScript();
        this.scrollTo(scrollCacheData.scrollY);
    }

    scrollTo(scrollY) {
        setTimeout(() => { document.getElementsByClassName('product-area')[0].scrollTop = scrollY; }, 100);
    }

    back() {
        this.location.back();
    }

    bindingSearchText(keyword: string) {
        if ( keyword ) {
            let brand = this.selectedBrand;
            if (brand === ALL) {
                brand = undefined;
        }
        this.router.navigate([], { queryParams: {
            keyword: keyword,
            brandPage: this.isBrandPage,
            brand: brand,
            campaignCategoryType: this.campaignCategoryType,
            categoryPage: this.isCategoryPage },
            replaceUrl: true});
        }
    }

    getCreativeProductSummaries() {
        this.showLoader();
        this.isSearching = true;
        this.startIndex = 0;
        this.products = [];
        this.creatives = [];
        this.productSort = new ProductSort(this.keyword, this.selectedBrand, this.campaignCategoryType, this.sortBy, this.sortType);
        forkJoin( [ this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword, this.categories, this.minPrice, this.maxPrice, this.sortBy, this.sortType, this.selectedBrand, this.campaignCategoryType ),
            this.creativeService.findCreatives(this.siteId, this.keyword, this.selectedBrand, this.campaignCategoryType, this.sortBy, this.sortType, maxNumberOfCreativesPerBrand),
            this.productService.countProductCreative(true, true, this.siteId, this.keyword, this.selectedBrand, this.categories, this.campaignCategoryType, this.minPrice, this.maxPrice)
        ] ).subscribe( data => {
                this.searchedKeyword = this.keyword;
                this.products = data[0];
                this.creatives = data[1].reduce((a, b) => a.concat(b.creatives), []);
                this.searchCount = data[2];
                this.isShowCreative = this.creatives.length > 0;
                this.isShowProduct = this.products.length > 0;
                this.isSearching = false;
                this.changeDefaultSortBy(this.isShowProduct, this.isShowCreative);
                this.initScript();
                this.hideLoader();
        } );
    }

    getProductSummaries() {
        if (this.isShowProduct) {
            this.isSearching = true;
            this.isNoMoreResult = false;
            this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword, this.categories, this.minPrice, this.maxPrice, this.sortBy, this.sortType, this.selectedBrand, this.campaignCategoryType )
            .subscribe( ( products: ProductSummary[] ) => {
                if ( products.length > 0 ) {
                    this.products = this.products.concat(products);
                } else {
                    this.isNoMoreResult = true;
                }
                this.isSearching = false;
            } );
        }
    }

    onScrollDown() {
        if (( this.startIndex + maxRecordPerPage ) > maxNumberOfDocuments) {
            this.isLimitReached = true;
        } else {
            if ( !this.isSearching ) {
                this.startIndex += maxRecordPerPage;
                this.getProductSummaries();
            }
        }
    }

    switchBrand(brand: string) {
        let switchBrand = brand;
        if (brand === ALL) {
            switchBrand = null;
        }
        this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { keyword: this.keyword,
                brand: switchBrand,
                brandPage: this.isBrandPage,
                campaignCategoryType: this.campaignCategoryType },
            replaceUrl: true
          });
    }

    getBrands() {
        this.campaignService.getCampaignsAvailableForInfluencer( this.siteService.getCurrentSiteId() ).subscribe( data => {
            if ( !this.isBrandPage ) {
                this.brands.push(ALL);
            }
            this.ecommerceBrands = data[ mainCategoryType.ECOMMERCE ].map( campaignCategory => campaignCategory.name );
            if ( this.campaignCategoryType ) {
                this.brands = this.brands.concat( data[this.getSelectedCampaignCategory( this.campaignCategoryType )].map( campaignCategory => campaignCategory.name ));
            } else {
                this.brands = this.brands.concat( Array.prototype.concat.apply( [], Object.values( data ) ).map( campaignCategory => campaignCategory.name ).filter(( v, i, a ) => a.indexOf( v ) === i ) );
            }
        } );
    }

    getSelectedCampaignCategory( selectedCampaignCategoryType: string ): string {
        switch ( selectedCampaignCategoryType ) {
            case "FINANCIAL": return mainCategoryType.FINANCIAL;
            case "OTHERS": return mainCategoryType.OTHERS;
            default: return mainCategoryType.ECOMMERCE;
        }
    }

    changeDefaultSortBy(isShowProduct: boolean, isShowCreative: boolean) {
        if(isShowCreative && !isShowProduct && this.sortBy == sortBys.PRICE.name) {
            this.sortBy = sortBys.DEFAULT.name;
            this.localStorageService.setItem( localStorageName.sortBy, sortBys.DEFAULT.name );
        }
    }

    selectMainCategoryType(type: string) {
        this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { campaignCategoryType: CATEGORY_NAME_MAP[type.toLowerCase()],
                keyword: this.searchedKeyword,
                categoryPage: this.isCategoryPage },
            replaceUrl: true});
    }

    initScript() {
        initializeScript();
    }

    redirectTo(id: string) {
        const scrollData = this.getScrollElement();
        const searchCacheData: SearchCacheData = new SearchCacheData(this.searchedKeyword, this.products, this.creatives, this.searchCount, this.startIndex);
        const scrollCacheData: ScrollCacheData = new ScrollCacheData(searchCacheData, scrollData.scrollTop);
        this.cacheService.set(cacheName.search, scrollCacheData);
        this.router.navigate(['/dashboard/details/', id]);
    }

    getScrollElement() : any {
        return document.getElementsByClassName('product-area')[0];
    }
}
