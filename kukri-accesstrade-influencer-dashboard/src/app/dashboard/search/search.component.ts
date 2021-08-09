import { FilterRequest } from './../../shared/models/filter/category-filter.model';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ProductSummary } from '../../shared/models/product-result';
import { CreativeService, LocalStorageService, ProductService } from '../../shared/services';
import { localStorageName, sortBys, sortTypes } from '../../shared/constants';
import { initialize as initializeScript } from './search-initial-script';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BaseComponent } from "src/app/shared";
import { CreativeSummary, CreativeDetails, ProductSort } from '../../shared/models';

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
    brand: string = '';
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

    constructor( private route: ActivatedRoute, private location: Location,
            private localStorageService: LocalStorageService,
            private productService: ProductService, private router: Router, private creativeService: CreativeService) {
        super();
        this.siteId = this.localStorageService.getStringItem( localStorageName.currentSiteId );
    }

    ngOnInit() {
        this.route.queryParams.subscribe( params => {
            this.keyword = params.keyword;
            this.brand = params.brand;
            this.campaignCategoryType = params.campaignCategoryType;
            this.categories = params.categories;
            this.minPrice = params.minPrice;
            this.maxPrice = params.maxPrice;
            this.sortBy = params.sortBy;
            this.sortType = params.sortType;
            this.getCreativeProductSummaries();
        });
    }

    back() {
        this.location.back();
    }

    bindingSearchText(keyword: string) {
        this.router.navigate([], {queryParams: {keyword: keyword, brand: this.brand, campaignCategoryType: this.campaignCategoryType}, replaceUrl: true});
    }

    getCreativeProductSummaries() {
        this.showLoader();
        this.isSearching = true;
        this.startIndex = 0;
        this.products = [];
        this.creatives = [];
        this.productSort = new ProductSort(this.keyword, this.brand, this.campaignCategoryType, this.sortBy, this.sortType);
        forkJoin( [ this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword, this.categories, this.minPrice, this.maxPrice, this.sortBy, this.sortType, this.brand, this.campaignCategoryType ),
            this.creativeService.findCreatives(this.keyword, this.brand, this.campaignCategoryType, this.sortBy, this.sortType, maxNumberOfCreativesPerBrand),
            this.productService.countProductCreative(true, true, this.siteId, this.keyword, this.brand, null, this.campaignCategoryType, null, null)
        ] ).subscribe( data => {
                this.products = data[0];
                this.creatives = data[1].reduce((a, b) => a.concat(b.creatives), []);
                this.searchCount = data[2];
                this.isShowCreative = this.creatives.length > 0;
                this.isShowProduct = this.products.length > 0;
                this.isSearching = false;
                this.initScript();
                this.hideLoader();
        } );
    }

    getProductSummaries() {
        if (this.isShowProduct) {
            this.isSearching = true;
            this.isNoMoreResult = false;
            this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword, this.categories, this.minPrice, this.maxPrice, this.sortBy, this.sortType, this.brand, this.campaignCategoryType )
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

    initScript() {
        initializeScript();
    }
}
