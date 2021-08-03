import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ProductSummary } from '../../shared/models/product-result';
import { CreativeService, LocalStorageService, ProductService } from '../../shared/services';
import { localStorageName, sortBys, sortTypes } from '../../shared/constants';
import { initialize as initializeScript } from './search-initial-script';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { CreativeSummary } from '../../shared/models/creative/creative-summary.model';
import { CreativeDetails } from '../../shared/models/creative/creative-details.model';
import { filter } from 'rxjs/operators';

const maxRecordPerPage = 20;
const maxNumberOfDocuments = 500;
const maxNumberOfCreativesPerBrand = 100;

@Component( {
    selector: 'app-search',
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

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
    isSearching: boolean = false;
    isLimitReached: boolean = false;
    isNoMoreResult: boolean = false;
    sortBy: string = '';
    sortType: string = '';
    sortName: string = '';
    sortBys = sortBys;
    sortTypes = sortTypes;

    constructor( private route: ActivatedRoute, private location: Location,
            private localStorageService: LocalStorageService,
            private productService: ProductService, private router: Router, private creativeService: CreativeService) {
        this.siteId = this.localStorageService.getStringItem( localStorageName.currentSiteId );
        this.initSortElementFromLocalStorage();
    }

    ngOnInit() {
        this.route.queryParams.subscribe( params => {
            this.keyword = params.keyword;
            this.brand = params.brand;
            this.campaignCategoryType = params.campaignCategoryType;
            this.sortBy = params.sortBy;
            this.sortType = params.sortType;
            this.getCreativeProductSummaries();
        });
    }

    backHome() {
        this.router.navigate( ['/dashboard'] );
    }

    bindingSearchText(keyword: string) {
        this.router.navigate([], {queryParams: {keyword: keyword, brand: this.brand, campaignCategoryType: this.campaignCategoryType, sortBy: this.sortBy, sortType: this.sortType }});
    }

    getCreativeProductSummaries() {
        this.isSearching = true;
        this.startIndex = 0;
        this.products = [];
        this.creatives = [];
        forkJoin( [ this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword, this.sortBy, this.sortType ),
            this.creativeService.findCreatives(this.keyword, this.brand, this.campaignCategoryType, this.sortBy, this.sortType, maxNumberOfCreativesPerBrand) 
        ] ).subscribe( data => {
                this.products = data[0];
                this.creatives = data[1].reduce((a, b) => a.concat(b.creatives), []);
                this.isShowCreative = this.creatives.length > 0;
                this.isShowProduct = this.products.length > 0;
                this.isSearching = false;
                this.initScript();
        } );
    }
f
    getProductSummaries() {
        if (this.isShowProduct) {
            this.isSearching = true;
            this.isNoMoreResult = false;
            this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword, this.sortBy, this.sortType )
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

    initSortElementFromLocalStorage() {
        const sortByStorage = this.localStorageService.getStringItem( localStorageName.sortBy);
        const sortTypeStorage = this.localStorageService.getStringItem( localStorageName.sortType);
        const sortBy = this.getSortBy(sortByStorage);
        const sortType = this.getSortType(sortTypeStorage);
        this.sortName = this.getSortedFromLocalStorage(sortBy, sortType)
    }

    sortProductCreative(sortBy, sortType) {
        if(sortBy == this.sortBys.DEFAULT) {
            this.sortName = sortBy.value;
            this.router.navigate( [], { queryParams: {keyword: this.keyword, brand: this.brand, campaignCategoryType: this.campaignCategoryType }});
        } else {
            this.sortName = [sortBy.value, '-', sortType.value].join(' ');
            this.router.navigate( [], { queryParams: {keyword: this.keyword, brand: this.brand, campaignCategoryType: this.campaignCategoryType, sortBy: sortBy.name, sortType: sortType.name }});
            this.localStorageService.setItem( localStorageName.sortType, sortType.name );
        }
        this.localStorageService.setItem( localStorageName.sortBy, sortBy.name );
    }

    getSortBy(name: string) {
        for(const index in sortBys) {
            if(name == sortBys[index].name) {
                return sortBys[index];
            }
        }
        return sortBys.DEFAULT;
    }

    getSortType(name: string) {
        for(const index in sortTypes) {
            if(name == sortTypes[index].name) {
                return sortTypes[index];
            }
        }
        return sortTypes.DESC;
    }

    getSortedFromLocalStorage(sortBy, sortType) {
        return sortBy == this.sortBys.DEFAULT ? sortBy.value : [sortBy.value, '-', sortType.value].join(' ');
    }
}
