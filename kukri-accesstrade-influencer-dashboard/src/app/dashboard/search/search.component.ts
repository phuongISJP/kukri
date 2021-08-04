import { FilterRequest } from './../../shared/models/filter/category-filter.model';
import { ActivatedRoute, Router, Scroll } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ProductSummary } from '../../shared/models/product-result';
import { CreativeService, LocalStorageService, ProductService } from '../../shared/services';
import { localStorageName } from '../../shared/constants';
import { initialize as initializeScript } from './search-initial-script';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { CreativeSummary } from '../../shared/models/creative/creative-summary.model';
import { CreativeDetails } from '../../shared/models/creative/creative-details.model';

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
    categories: string = '';
    minPrice: number;
    maxPrice: number;

    isSearching: boolean = false;
    isLimitReached: boolean = false;
    isNoMoreResult: boolean = false;

    constructor( private route: ActivatedRoute, private location: Location,
            private localStorageService: LocalStorageService,
            private productService: ProductService, private router: Router, private creativeService: CreativeService) {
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
            this.getCreativeProductSummaries();
        });
    }

    backHome() {
        this.router.navigate( ['/dashboard'] );
    }

    bindingSearchText(keyword: string) {
        this.router.navigate([], {queryParams: {keyword: keyword, brand: this.brand, campaignCategoryType: this.campaignCategoryType}});
    }

    getCreativeProductSummaries() {
        this.isSearching = true;
        this.startIndex = 0;
        this.products = [];
        this.creatives = [];
        forkJoin( [ this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword, this.categories, this.minPrice, this.maxPrice ),
            this.creativeService.findCreatives(this.keyword, this.brand, this.campaignCategoryType, maxNumberOfCreativesPerBrand) 
        ] ).subscribe( data => {
                this.products = data[0];
                this.creatives = data[1].reduce((a, b) => a.concat(b.creatives), []);
                this.isShowCreative = this.creatives.length > 0;
                this.isShowProduct = this.products.length > 0;
                this.isSearching = false;
                this.initScript();
        } );
    }

    getProductSummaries() {
        if (this.isShowProduct) {
            this.isSearching = true;
            this.isNoMoreResult = false;
            this.productService.findProductSummaries( this.siteId, maxRecordPerPage, this.startIndex, this.keyword, this.categories, this.minPrice, this.maxPrice )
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
