import { CATEGORY_NAME_MAP } from './../../shared/constants/category';
import { ALL, FilterRequest } from './../../shared/models/filter/category-filter.model';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ProductSummary } from '../../shared/models/product-result';
import { CampaignService, CreativeService, LocalStorageService, ProductService, SiteService } from '../../shared/services';
import { localStorageName, mainCategoryType, MAIN_CATEGORY_TYPES, sortBys, sortTypes } from '../../shared/constants';
import { initialize as initializeScript } from './search-initial-script';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BaseComponent } from "src/app/shared";
import { CreativeSummary, CreativeDetails, ProductSort } from '../../shared/models';

const maxRecordPerPage = 20;
const maxNumberOfDocuments = 500;
const maxNumberOfCreativesPerBrand = 1000;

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
            private siteService: SiteService ) {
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
            this.getCreativeProductSummaries();
        });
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
            this.creativeService.findCreatives(this.keyword, this.selectedBrand, this.campaignCategoryType, this.sortBy, this.sortType, maxNumberOfCreativesPerBrand),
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
}
